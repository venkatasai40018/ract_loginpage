import React from 'react';
import Layout from '../components/Layout';

export default function Profile(){
  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Welcome to user page</h1>
        <p className="text-gray-600">This is your profile area.</p>
      </div>
    </Layout>
  );
}
