import React from "react";
import { Routes as ParentRoute, Route } from "react-router-dom";
import Admin from "../view/admin/Admin";
import Users from "../view/admin/users/Users";
import UsersCreate from "../view/admin/users/UsersCreate";
import UsersUpdate from "../view/admin/users/UsersUpdate";
import UsersDelete from "../view/admin/users/UsersDelete";
import ProductsSync from "../view/admin/products/ProductsSync";
import ProductsUpdate from "../view/admin/products/ProductsUpdate";
import ProductsDelete from "../view/admin/products/ProductsDelete";
import OrdersUpdate from "../view/admin/orders/OrdersUpdate";
import OrdersDelete from "../view/admin/orders/OrdersDelete";

export const Routes: React.FC = () => {
  return (
    <ParentRoute>
      <Route path="/" element={<Admin />}>
        <Route path="users/users" element={<Users />} />
        <Route path="users/create" element={<UsersCreate />} />
        <Route path="users/update" element={<UsersUpdate />} />
        <Route path="users/delete" element={<UsersDelete />} />
        <Route path="products/sync" element={<ProductsSync />} />
        <Route path="products/update" element={<ProductsUpdate />} />
        <Route path="products/delete" element={<ProductsDelete />} />
        <Route path="orders/update" element={<OrdersUpdate />} />
        <Route path="orders/delete" element={<OrdersDelete />} />
      </Route>
      <Route path="/dashboard" element={<div>Dashboard</div>} />
    </ParentRoute>
  );
};
