import React from 'react';
import Layout from '../components/Layout';

export default function Dashboard(){
  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-600">Protected dashboard content goes here.</p>
      </div>
    </Layout>
  );
}
