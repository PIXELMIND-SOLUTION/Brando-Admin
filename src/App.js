import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";

import Dashboard from "./pages/Dashboard";
import Properties from "./views/hostels/Hostels";
import Agents from "./pages/Agents";
import Customers from "./pages/Customers";
import Enquiries from "./pages/Enquiries";

import CreateHostel from "./views/hostels/CreateHostel";
import Login from "./views/Login";
import Category from "./views/Category";
import SingleHostel from "./views/hostels/SingleHostel";
import Hostels from "./views/hostels/Hostels";
import PendingVendors from "./views/Vendors/PendingVendors";
import UserBanners from "./views/banners/UserBanners";
import VendorBanners from "./views/banners/VendorBaners";
import AllVendors from "./views/Vendors/AllVendors";
import EditVendor from "./views/Vendors/EditVendor";
import SingleVendorDetails from "./views/Vendors/SingleVendorDetails";
import AllBookings from "./views/Bookings/AllBookings";
import SingleBooking from "./views/Bookings/SingleBooking";
import VendorBookings from "./views/Bookings/VendorBookings";
import Notifications from "./views/Notifications/Notifications";
import AllUserPayments from "./views/Payments/AllUserPayments";
import SingleUserPayments from "./views/Payments/SingleUserPayments";
import HostelUsers from "./views/hostels/HostelUsers";
import RecommendedHostels from "./views/hostels/RecommendedHostels";
import BrandoComponent from "./pages/BrandoComponent";
import WorkingPeople from "./views/BrandoDashboard/WorkingPeople";
import BusinessOwners from "./views/BrandoDashboard/BusinessOwners";
import AgriSell from "./views/BrandoDashboard/AgriSell";
import AgriBuy from "./views/BrandoDashboard/AgriBuy";
import Brands from "./views/BrandoDashboard/Brands";
import Influencers from "./views/BrandoDashboard/Influencers";
import Entrepreneurs from "./views/BrandoDashboard/Entrepreneurs";
import Funders from "./views/BrandoDashboard/Funders";
import AllProducts from "./views/products/AllProducts";
import CreateProductAndCategory from "./views/products/CreateCategoryAndProduct";
import ProductBanners from "./views/banners/ProductBanners";
import ProductOrders from "./views/products/ProductBookings";
import SingleUserProductOrders from "./views/products/SingleUserProductOrders";
import SingleVendorProductOrders from "./views/products/SingleVendorProductOrders";
import Offers from "./pages/Offers";
import PrivateRoute from "./components/PrivateRoute";
import JobCategory from "./views/JobCategory";
import AgriCategory from "./views/AgriCategory";

const App = () => {
  return (
    <Routes>

      {/* Login Route */}
      <Route path="/" element={<Login />} />

      <Route element={<PrivateRoute />}>
        {/* Dashboard Layout */}
        <Route path="/dashboard" element={<AdminLayout />}>

          <Route index element={<BrandoComponent />} />
          <Route path="working-people" element={<WorkingPeople />} />
          <Route path="business-owners" element={<BusinessOwners />} />
          <Route path="agri-sell" element={<AgriSell />} />
          <Route path="agri-buy" element={<AgriBuy />} />
          <Route path="brands" element={<Brands />} />
          <Route path="influencers" element={<Influencers />} />
          <Route path="entrepreneurs" element={<Entrepreneurs />} />
          <Route path="funders" element={<Funders />} />

          <Route path="brando" element={<Dashboard />} />

          <Route path="category" element={<Category />} />

          <Route path="job-category" element={<JobCategory/>}/>
          <Route path="agri-category" element={<AgriCategory />} />

          <Route path="create-product" element={<CreateProductAndCategory />} />
          <Route path="products" element={<AllProducts />} />
          <Route path="product-bookings" element={<ProductOrders />} />
          <Route path="orders/user/:userId" element={<SingleUserProductOrders />} />
          <Route path="orders/vendor/:vendorId" element={<SingleVendorProductOrders />} />

          <Route path="offers" element={<Offers />} />

          <Route path="agents" element={<Agents />} />
          <Route path="customers" element={<Customers />} />
          <Route path="enquiries" element={<Enquiries />} />

          {/* <Route path="create-hostel" element={<CreateHostel />} /> */}
          <Route path="hostels" element={<Hostels />} />
          <Route path="hostels/:id" element={<SingleHostel />} />
          <Route path="hostel/users/:hostelId" element={<HostelUsers />} />
          <Route path="recommended-hostels" element={<RecommendedHostels />} />

          <Route path="banners" element={<UserBanners />} />
          <Route path="vendor-banners" element={<VendorBanners />} />
          <Route path="product-banners" element={<ProductBanners />} />

          <Route path="vendors/pending" element={<PendingVendors />} />
          <Route path="vendors" element={<AllVendors />} />
          <Route path="vendors/:id" element={<SingleVendorDetails />} />
          <Route path="vendors/edit/:id" element={<EditVendor />} />

          <Route path="bookings" element={<AllBookings />} />
          <Route path="bookings/:id" element={<SingleBooking />} />
          <Route path="vendors/:id/bookings" element={<VendorBookings />} />

          <Route path="payments" element={<AllUserPayments />} />
          <Route path="user-payments/:userId" element={<SingleUserPayments />} />

          <Route path="notifications" element={<Notifications />} />

        </Route>
      </Route>

      {/* Default Redirect */}
      <Route path="*" element={<Navigate to="/dashboard" />} />

    </Routes >
  );
};

export default App;