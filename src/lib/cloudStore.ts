import { getAuth, signInAnonymously, onAuthStateChanged, type User } from 'firebase/auth';
import {
  getFirestore, doc, getDoc, setDoc, collection, getDocs, deleteDoc, writeBatch,
} from 'firebase/firestore';
import { getFirebaseApp } from './firebase';
import type { DayLog, Profile, Store } from './store';

function currentUser(): Promise<User> {
  const auth = getAuth(getFirebaseApp());
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      unsub();
      if (user) resolve(user);
      else signInAnonymously(auth).then((c) => resolve(c.user), reject);
    }, reject);
  });
}

export async function createCloudStore(): Promise<Store> {
  const user = await currentUser();
  const db = getFirestore(getFirebaseApp());
  const userDoc = doc(db, 'users', user.uid);
  const daysCol = collection(userDoc, 'days');

  return {
    kind: 'cloud',
    async loadProfile() {
      const snap = await getDoc(userDoc);
      return snap.exists() ? (snap.data() as Profile) : null;
    },
    async saveProfile(profile) {
      await setDoc(userDoc, profile);
    },
    async loadLogs() {
      const snap = await getDocs(daysCol);
      const logs: Record<string, DayLog> = {};
      snap.forEach((d) => { logs[d.id] = d.data() as DayLog; });
      return logs;
    },
    async saveLog(log) {
      // Firestore rejects undefined fields, so drop them.
      const clean = Object.fromEntries(Object.entries(log).filter(([, v]) => v !== undefined));
      await setDoc(doc(daysCol, log.date), clean);
    },
    async reset() {
      const snap = await getDocs(daysCol);
      const batch = writeBatch(db);
      snap.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      await deleteDoc(userDoc);
    },
  };
}
