'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function withAdmin(Component: any) {
  return function WithAdmin(props: any) {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!user || user.role !== 'admin') {
        router.push('/login');
      }
    }, [user, router]);

    if (!user || user.role !== 'admin') return <p>Loading...</p>;

    return <Component {...props} />;
  };
}
