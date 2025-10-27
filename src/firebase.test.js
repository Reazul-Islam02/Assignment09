import { auth } from './Firebase.config';

console.log('Testing Firebase Auth Status:');
console.log('Auth object exists:', !!auth);
console.log('Current user:', auth.currentUser);

auth.onAuthStateChanged((user) => {
  console.log('Auth state changed:', user ? 'User logged in' : 'No user');
});

// Export the auth object for debugging
window.auth = auth;