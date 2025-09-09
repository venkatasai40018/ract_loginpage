import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login(){
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [pwTouched, setPwTouched] = useState(false);

  const pwChecks = (pw) => ({
    length: pw.length >= 8,
    lower: /[a-z]/.test(pw),
    upper: /[A-Z]/.test(pw),
    digit: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  });

  const isStrongPassword = (pw) => {
    const c = pwChecks(pw);
    return c.length && c.lower && c.upper && c.digit && c.special;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Simple client-side validation (replace with real auth)
    const eobj = {};
    if (!form.username) eobj.username = 'Username is required';
    else if (!form.username.endsWith('@gmail.com')) eobj.username = 'Username must end with @gmail.com';
    if (!form.password) eobj.password = 'Password is required';
    else if (!isStrongPassword(form.password)) eobj.password = 'Password is not strong enough';

    setErrors(eobj);
    if (Object.keys(eobj).length) return;

    console.log('login', form);
    // navigate to home after login
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign in to your account</h2>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              type="text"
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded"
              value={form.password}
              onChange={(e) => { setForm({ ...form, password: e.target.value }); setPwTouched(true); }}
              onBlur={() => setPwTouched(true)}
              type="password"
            />
            {/* live password strength */}
            {pwTouched && (
              <ul className="mt-2 text-sm space-y-1">
                {(() => { const c = pwChecks(form.password); return (
                  <>
                    <li className={c.length ? 'text-green-600' : 'text-gray-500'}>● At least 8 characters</li>
                    <li className={c.lower ? 'text-green-600' : 'text-gray-500'}>● a lowercase letter</li>
                    <li className={c.upper ? 'text-green-600' : 'text-gray-500'}>● an uppercase letter</li>
                    <li className={c.digit ? 'text-green-600' : 'text-gray-500'}>● a number</li>
                    <li className={c.special ? 'text-green-600' : 'text-gray-500'}>● a special character (e.g. !@#$%)</li>
                  </>
                ); })()}
              </ul>
            )}
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" type="submit">Login</button>
        </form>

        <p className="mt-4 text-center text-sm">Don't have an account? <Link to="/signup" className="text-blue-600">Signup</Link></p>
      </div>
    </div>
  );
}
