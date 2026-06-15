import { useEffect, useState } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import { getAdminAnalytics } from "../../services/adminService";

function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getAdminAnalytics();

      setAnalytics(data.analytics);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Stores</h2>
          <p className="text-3xl">{analytics?.totalStores || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Pending</h2>
          <p className="text-3xl">{analytics?.pendingStores || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Products</h2>
          <p className="text-3xl">{analytics?.totalProducts || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Orders</h2>
          <p className="text-3xl">{analytics?.totalOrders || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Vendors</h2>
          <p className="text-3xl">{analytics?.totalVendors || 0}</p>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
