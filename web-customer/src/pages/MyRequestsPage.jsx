import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ClipboardList, MapPin, Calendar, Loader2, RefreshCcw } from "lucide-react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../config";

const MyRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLoading(false);
      return;
    }
    const user = JSON.parse(storedUser);

    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/requests/my?user_id=${user.id}`);
      // Note: In a real scenario, the backend should filter by user ID.
      // Based on the assessment requirements, we'll fetch all and maybe filter client-side if needed,
      // but usually the GET /api/requests endpoint on the backend handles the filtering if auth is present.
      setRequests(res.data.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load requests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ClipboardList className="w-8 h-8 text-blue-600" />
            My Requests
          </h1>
          <p className="text-gray-500 mt-2">View and track your towing requests.</p>
        </div>
        {/* <button
          onClick={fetchRequests}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50 transition-all shadow-sm disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button> */}
      </div>

      {loading ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
          <p className="text-gray-500 font-medium">Loading your requests...</p>
        </div>
      ) : requests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((request, index) => (
            <motion.div
              key={request.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <ClipboardList className="w-6 h-6 text-blue-600" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                  ${request.status === 'completed' ? 'bg-green-100 text-green-700' : 
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-blue-100 text-blue-700'}`}>
                  {request.status || 'Active'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2">{request.customer_name}</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mt-0.5 text-gray-400 flex-shrink-0" />
                  <p className="line-clamp-2">{request.location}</p>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mt-0.5 text-gray-400 flex-shrink-0" />
                  <p>{new Date(request.created_at).toLocaleDateString()} {new Date(request.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>

              {request.note && (
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic border-l-4 border-blue-200">
                  "{request.note}"
                </div>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-gray-100 p-8 text-center"
        >
          <div className="bg-gray-50 p-6 rounded-full mb-6">
            <ClipboardList className="w-12 h-12 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No requests found</h2>
          <p className="text-gray-500 max-w-md mb-8">
            You haven't created any towing requests yet. Pick a location on the map to get started!
          </p>
          <a
            href="/CreateRequest"
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Create New Request
          </a>
        </motion.div>
      )}
    </div>
  );
};

export default MyRequestsPage;
