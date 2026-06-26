import { useEffect, useState } from 'react';
import api from '../lib/api';
import { UserProfile } from '../types/user';

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get<UserProfile>('/auth/me');
        setProfile(response.data);
      } catch (err) {
        setError('Unable to load profile. Please log in again.');
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Profile</h1>
        <p className="mt-2 text-sm text-slate-600">Manage your account, update your information, and track readiness.</p>
      </div>

      {error && <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}

      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-600">Name</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{profile?.name ?? 'Loading...'}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Email</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{profile?.email ?? 'Loading...'}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Role</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{profile?.role ?? 'Loading...'}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Member since</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{profile ? new Date(profile.createdAt).toLocaleDateString() : 'Loading...'}</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Account Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Edit Profile</button>
          <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">Change Password</button>
        </div>
      </section>
    </div>
  );
}
