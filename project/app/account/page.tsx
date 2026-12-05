'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, LogOut, Heart, ShoppingBag, User as UserIcon } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';
import { useShop } from '@/lib/shop-context';
import { useToast } from '@/hooks/use-toast';

export default function AccountPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [session, setSession] = useState<{ email?: string } | null>(null);
  const [checking, setChecking] = useState(true);
  const { wishlist, cartCount } = useShop();
  const { toast } = useToast();

  useEffect(() => {
    const supabase = getSupabase();
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ? { email: data.session.user?.email } : null);
      setChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s ? { email: s.user?.email } : null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const supabase = getSupabase();
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast({
          title: 'Welcome to Eena Meena',
          description: 'Your account has been created and you are signed in.',
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast({ title: 'Signed in', description: 'Welcome back.' });
      }
    } catch {
      toast({
        title: mode === 'signup' ? 'Could not create account' : 'Could not sign in',
        description: 'Please check your details and try again. Passwords need at least 6 characters.',
        variant: 'destructive',
      });
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    await getSupabase().auth.signOut();
    toast({ title: 'Signed out' });
  };

  if (checking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  // Signed in: compact account summary on the same single page
  if (session) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full rounded-lg border border-border p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
            <UserIcon className="h-6 w-6 text-primary" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-medium">My Account</h1>
          <p className="mt-1 truncate text-sm text-muted-foreground">{session.email}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link href="/wishlist" className="rounded-md border border-border p-4 transition-colors hover:border-primary">
              <Heart className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-2 text-sm font-medium">{wishlist.length} Saved</p>
            </Link>
            <Link href="/cart" className="rounded-md border border-border p-4 transition-colors hover:border-primary">
              <ShoppingBag className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-2 text-sm font-medium">{cartCount} In Bag</p>
            </Link>
          </div>
          <button
            onClick={signOut}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-foreground/20 py-2.5 text-sm font-medium transition-colors hover:border-destructive hover:text-destructive"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  // Not signed in: single-page sign in / create account
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 py-12">
      <div className="w-full rounded-lg border border-border p-8">
        <div className="text-center">
          <h1 className="font-serif text-2xl font-medium">
            {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === 'signin'
              ? 'Sign in to your Eena Meena account.'
              : 'Join Eena Meena for faster checkout and wishlists.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label htmlFor="name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Name
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="At least 6 characters"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {mode === 'signin' ? 'New to Eena Meena?' : 'Already have an account?'}{' '}
          <button
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            className="font-medium text-primary hover:underline"
          >
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
