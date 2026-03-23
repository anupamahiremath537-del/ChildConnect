import { supabase } from '../supabase/client';

/**
 * Upload an image file to Supabase Storage bucket
 * @param {File} file - The image file to upload
 * @param {string} bucket - The bucket name (e.g., 'case-photos', 'avatars')
 * @param {Object} options - Optional configuration
 * @returns {Promise<{publicUrl: string, fileName: string, error: null}|{error: string, publicUrl: null, fileName: null}>}
 */
export const uploadImage = async (file, bucket, options = {}) => {
  try {
    if (!file) {
      return { error: 'No file provided', publicUrl: null, fileName: null };
    }

    const { prefix = '', upsert = false, cacheControl = '3600', createRecord = false, caseId = null } = options;
    
    // Generate safe unique filename with timestamp
    const safeName = file.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-_.]/g, '');
    const fileName = `${prefix}${Date.now()}-${safeName}`;

    // Upload file to Supabase Storage bucket
    const { error: uploadError, data } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl,
        upsert
      });

    if (uploadError) {
      return { error: uploadError.message, publicUrl: null, fileName: null };
    }

    // Get public URL for the uploaded file
    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(fileName);

    const result = {
      publicUrl: urlData.publicUrl,
      fileName,
      error: null
    };

    // Optionally create a DB record in `images` table that links the uploaded file
    if (createRecord) {
      try {
        // Try to get session user id (may be null for anon)
        const { data: { session } = {} } = await supabase.auth.getSession();
        const userId = session?.user?.id || null;

        const insertPayload = {
          user_id: userId,
          bucket,
          path: fileName,
          url: urlData.publicUrl,
          filename: file.name,
          content_type: file.type || null,
          size: file.size || null,
          case_id: caseId || null
        };

        const { error: insertError } = await supabase.from('images').insert([insertPayload]);
        if (insertError) {
          // Log but don't fail the whole upload — caller can decide what to do
          console.error('Failed to insert image record:', insertError);
          result.recordError = insertError.message || JSON.stringify(insertError);
        }
      } catch (err) {
        console.error('Unexpected error creating image record:', err);
        result.recordError = err?.message || String(err);
      }
    }

    return result;
  } catch (err) {
    return { error: err.message, publicUrl: null, fileName: null };
  }
};

/**
 * Delete an image from Supabase Storage bucket
 * @param {string} filePath - The file path to delete
 * @param {string} bucket - The bucket name
 * @returns {Promise<{success: boolean, error: null}|{error: string, success: false}>}
 */
export const deleteImage = async (filePath, bucket) => {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      return { error: error.message, success: false };
    }

    return { success: true, error: null };
  } catch (err) {
    return { error: err.message, success: false };
  }
};

/**
 * Upload multiple images to Supabase Storage
 * @param {File[]} files - Array of image files
 * @param {string} bucket - The bucket name
 * @param {Object} options - Optional configuration
 * @returns {Promise<Array>} - Array of upload results
 */
export const uploadMultipleImages = async (files, bucket, options = {}) => {
  if (!Array.isArray(files) || files.length === 0) {
    return [{ error: 'No files provided', publicUrl: null, fileName: null }];
  }

  const results = await Promise.all(
    files.map(file => uploadImage(file, bucket, options))
  );
  return results;
};

/**
 * Get all files in a Supabase Storage bucket
 * @param {string} bucket - The bucket name
 * @param {string} path - Optional path within bucket
 * @returns {Promise<{files: Array, error: null}|{error: string, files: null}>}
 */
export const listBucketFiles = async (bucket, path = '') => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (error) {
      return { error: error.message, files: null };
    }

    return { files: data, error: null };
  } catch (err) {
    return { error: err.message, files: null };
  }
};

/**
 * Get public URL for a file in Supabase Storage
 * @param {string} filePath - The file path
 * @param {string} bucket - The bucket name
 * @returns {string} - Public URL
 */
export const getPublicUrl = (filePath, bucket) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
};

/**
 * Update file metadata (e.g., cache control)
 * @param {string} filePath - The file path
 * @param {string} bucket - The bucket name
 * @param {Object} metadata - Metadata to update
 * @returns {Promise<{success: boolean, error: null}|{error: string, success: false}>}
 */
export const updateFileMetadata = async (filePath, bucket, metadata = {}) => {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .update(filePath, new Blob(), {
        cacheControl: metadata.cacheControl || '3600',
        contentType: metadata.contentType || 'image/*',
        upsert: true
      });

    if (error) {
      return { error: error.message, success: false };
    }

    return { success: true, error: null };
  } catch (err) {
    return { error: err.message, success: false };
  }
};
