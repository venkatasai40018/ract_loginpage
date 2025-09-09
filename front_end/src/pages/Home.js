import React from 'react';
import Layout from '../components/Layout';

export default function Home(){
  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Welcome piddi</h1>
        <p className="text-gray-600">This is the home page. Use the sidebar to navigate.</p>
      </div>
    </Layout>
  );
}
