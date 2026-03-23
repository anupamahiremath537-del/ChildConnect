import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '../supabase/client';
import { useToast } from '../components/ToastProvider';

const Profile = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [session, setSession] = useState(null);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [contact, setContact] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [errors, setErrors] = useState({});

  const loadProfile = useCallback(async (id) => {
    try {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle();
      if (error) {
        // Log the error but don't show repeated toasts (suppress "PGRST116" which is "not found")
        if (error.code !== 'PGRST116') {
          toast.push('Error loading profile: ' + error.message, { type: 'error' });
        }
      } else if (data) {
        setName(data.name || '');
        setUsername(data.username || '');
        setContact(data.contact || '');
        setAvatarUrl(data.avatar_url || '');
      }
      // If data is null, profile doesn't exist yet — that's okay, form starts empty
    } catch (err) {
      console.error('Profile load error:', err);
      toast.push('Error loading profile: ' + (err?.message || 'Unknown error'), { type: 'error' });
    }
    setLoading(false);
  }, [toast]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        loadProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session);
      if (session) loadProfile(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, [loadProfile]);

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Name required';
    if (!username.match(/^[a-zA-Z0-9_]{3,}$/)) next.username = '3+ chars, alphanumeric/underscore';
    if (!contact || !contact.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$|^(\+?[0-9]{7,10})$/)) next.contact = 'Valid email or phone required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!session) return;
    if (!validate()) return;
    setSaving(true);

    // Username uniqueness if changed
    const { data: existing, error: userCheckError } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username.trim())
      .neq('id', session.user.id)
      .limit(1);
    if (userCheckError) {
      toast.push('Username check failed', { type: 'error' });
      setSaving(false);
      return;
    }
    if (existing && existing.length) {
      setErrors(prev => ({ ...prev, username: 'Username already taken' }));
      toast.push('Username already taken', { type: 'error' });
      setSaving(false);
      return;
    }

    let uploadedAvatarUrl = avatarUrl;
    if (avatarFile) {
      const safeName = avatarFile.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-_.]/g, '');
      const fileName = `${session.user.id}-${Date.now()}-${safeName}`;
      try {
        const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, avatarFile, {
          cacheControl: '3600', upsert: true, contentType: avatarFile.type
        });
        if (uploadError) {
          console.error('Avatar upload error', uploadError);
          toast.push('Avatar upload failed: ' + (uploadError.message || JSON.stringify(uploadError)), { type: 'error' });
          setSaving(false);
          return;
        }
        const { data: pub } = supabase.storage.from('avatars').getPublicUrl(fileName);
        uploadedAvatarUrl = pub.publicUrl;
      } catch (err) {
        console.error('Unexpected avatar upload error', err);
        toast.push('Unexpected avatar upload error: ' + (err?.message || String(err)), { type: 'error' });
        setSaving(false);
        return;
      }
    }

    const { error: upsertError } = await supabase.from('profiles').upsert({
      id: session.user.id,
      name: name.trim(),
      username: username.trim(),
      contact: contact.trim(),
      avatar_url: uploadedAvatarUrl
    });
    if (upsertError) {
      toast.push('Save failed: ' + upsertError.message, { type: 'error' });
    } else {
      toast.push('Profile saved', { type: 'success' });
      setAvatarUrl(uploadedAvatarUrl);
    }
    setSaving(false);
  };

  if (loading) return <div className="p-4 pt-20 contrast-text">Loading profile...</div>;
  if (!session) return <div className="p-4 pt-20 contrast-text">Please login to view profile.</div>;

  return (
    <div className="max-w-xl mx-auto p-4 pt-20">
      <h1 className="text-3xl font-bold mb-6 contrast-text">Your Profile</h1>
      <form onSubmit={handleSave} className="space-y-4 bg-dark-surface/50 rounded-lg p-6 border border-dark-muted">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-dark-muted overflow-hidden flex items-center justify-center">
            {avatarUrl ? <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <span className="text-sm contrast-text">No Avatar</span>}
          </div>
          <input type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files[0])} className="text-sm contrast-text" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 contrast-text">Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded bg-white/5 dark:bg-dark-surface border border-dark-muted contrast-text focus:outline-none" />
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 contrast-text">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-3 py-2 rounded bg-white/5 dark:bg-dark-surface border border-dark-muted contrast-text focus:outline-none" />
          {errors.username && <p className="text-xs text-red-400 mt-1">{errors.username}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 contrast-text">Contact (Email or Phone)</label>
          <input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full px-3 py-2 rounded bg-white/5 dark:bg-dark-surface border border-dark-muted contrast-text focus:outline-none" />
          {errors.contact && <p className="text-xs text-red-400 mt-1">{errors.contact}</p>}
        </div>
        <button disabled={saving} type="submit" className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
