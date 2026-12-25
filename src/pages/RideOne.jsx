import { Routes, Route } from "react-router-dom";

import Auth from "./Auth/Auth";
import Login from "./Auth/components/Login/Login";
import Register from "./Auth/components/Register/Register";
import Profile from "./Auth/components/Profile/Profile";
import Rider from "./Rider/RiderHome";
import DestinationSearch from "./Rider/DestinationSearch";
import RoutePreview from "./Rider/RoutePreview";
import RideTypes from "./Rider/RideTypes";
import ConfirmRide from "./Rider/ConfirmRide";
import SearchCaptain from "./RideFlow/SearchCaptain";
import CaptainAssigned from "./RideFlow/CaptainAssigned";
import RideInProgress from "./RideFlow/RideInProgress";
import RideCompleted from "./RideFlow/RideCompleted";
import RateCaptain from "./RideFlow/RateCaptain";
import RideHistory from "./Account/RideHistory";
import UserProfile from "./Account/UserProfile";
import Wallet from "./Account/Wallet";
import Settings from "./Account/Setting";
import SafetyCenter from "./Account/SafetyCenter";
import Notifications from "./Account/Notifications";
import PaymentMethods from "./Account/PaymentMethods";
import SavedPlaces from "./Account/SavedPlaces";
import CaptainLogin from "./Captain/CaptainLogin";
import CaptainDashboard from "./Captain/CaptainDashboard";
import IncomingRide from "./Captain/IncomingRide";
import NavigatePickup from "./Captain/NavigatePickup";
import CaptainRideProgressScreen from "./Captain/CaptainRideProgress";
import EarningsDashboardScreen from "./Captain/EarningsDashboard";
import CaptainProfileScreen from "./Captain/CaptainProfileScreen";
import CaptainRatingsScreen from "./Captain/CaptainRatingsScreen";
import CaptainHistoryScreen from "./Captain/CaptainHistoryScreen";
import SplashScreen from "./Loading/SplashScreen";
import CaptainRegister from "./Captain/CaptainRegister";
import ProtectedRoute from "../routes/ProtectedRoutes";

const RideOne = () => {
  return (
    <Routes>
      {/* ================================
      PUBLIC ROUTES
  ================================= */}

      <Route path="/" element={<SplashScreen />} />

      <Route path="/welcome" element={<Auth />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/complete-profile" element={<Profile />} />

      <Route path="/captain-login" element={<CaptainLogin />} />

      <Route path="/captain-register" element={<CaptainRegister />} />

      {/* ================================
      PROTECTED ROUTES
  ================================= */}

      <Route element={<ProtectedRoute />}>
        {/* Rider Routes */}

        <Route path="/rider-home" element={<Rider />} />

        <Route path="/destination-search" element={<DestinationSearch />} />

        <Route path="/route-preview" element={<RoutePreview />} />

        <Route path="/ride-types" element={<RideTypes />} />

        <Route path="/confirm-ride" element={<ConfirmRide />} />

        {/* Ride Flow */}

        <Route path="/searching-captain" element={<SearchCaptain />} />

        <Route path="/captain-assigned" element={<CaptainAssigned />} />

        <Route path="/ride-in-progress" element={<RideInProgress />} />

        <Route path="/ride-completed" element={<RideCompleted />} />

        <Route path="/rate-captain" element={<RateCaptain />} />

        {/* Account */}

        <Route path="/activity" element={<RideHistory />} />

        <Route path="/profile" element={<UserProfile />} />

        <Route path="/wallet" element={<Wallet />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/safety-center" element={<SafetyCenter />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route path="/payment-methods" element={<PaymentMethods />} />

        <Route path="/saved-places" element={<SavedPlaces />} />

        {/* Captain */}

        <Route path="/captain-dashboard" element={<CaptainDashboard />} />

        <Route path="/incoming-ride" element={<IncomingRide />} />

        <Route path="/navigate-pickup" element={<NavigatePickup />} />

        <Route
          path="/captain-ride-progress"
          element={<CaptainRideProgressScreen />}
        />

        <Route path="/earnings" element={<EarningsDashboardScreen />} />

        <Route path="/captain-profile" element={<CaptainProfileScreen />} />

        <Route path="/captain-ratings" element={<CaptainRatingsScreen />} />

        <Route path="/captain-history" element={<CaptainHistoryScreen />} />
      </Route>
    </Routes>
  );
};

export default RideOne;
