import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// FIXED: Matching the exact names exported in your adminSlice.js
import { 
  fetchAllUsers, 
  addUser, 
  updateUserRole, 
  deleteUser 
} from "../../redux/slices/adminSlice";

const UserManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { users = [], loading, error } = useSelector((state) => state.admin || {});

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/");
    }
    // FIXED: Using fetchAllUsers to match the import
    dispatch(fetchAllUsers());
  }, [user, navigate, dispatch]);

  /* ---------------- FORM STATE ---------------- */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  /* ---------------- HANDLERS ---------------- */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(addUser(formData));
    setFormData({ name: "", email: "", password: "", role: "customer" });
  };

  const handleRoleChange = (userId, newRole) => {
    // FIXED: Find the existing user details because updateUserRole thunk 
    // requires id, name, and email in its current slice definition
    const existingUser = users.find((u) => u._id === userId);
    
    if (existingUser) {
      dispatch(
        updateUserRole({ 
          id: userId, 
          role: newRole,
          name: existingUser.name,
          email: existingUser.email 
        })
      );
    }
  };

  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(userId));
    }
  };

  /* ---------------- UI (Remaining code stays the same) ---------------- */
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">User Management</h2>
        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
          Total Users: {users.length}
        </span>
      </div>

      {loading && <p className="text-blue-500 animate-pulse">Updating users...</p>}
      {error && <p className="text-red-500 bg-red-50 p-3 rounded mb-4">Error: {error}</p>}

      {/* Add User Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-10">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Add New User</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded-lg outline-none" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded-lg outline-none" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full p-2 border rounded-lg outline-none" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Role</label>
            <select name="role" value={formData.role} onChange={handleChange} className="w-full p-2 border rounded-lg bg-gray-50 outline-none">
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="lg:col-span-4">
            <button type="submit" className="bg-green-600 text-white px-8 py-2.5 rounded-lg font-bold hover:bg-green-700">Create User Account</button>
          </div>
        </form>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">User Name</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Email</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Role</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{u.name} {u._id === user?._id && "(You)"}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4">
                  <select 
                    value={u.role} 
                    disabled={u._id === user?._id} 
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDelete(u._id)} disabled={u._id === user?._id} className="text-red-600 font-bold disabled:opacity-30">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;