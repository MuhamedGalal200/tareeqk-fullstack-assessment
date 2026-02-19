import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "framer-motion";
import { MapPin, User, StickyNote, Send, Loader2, Navigation } from "lucide-react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../config";

const LocationPicker = ({ setCoordinates }) => {
  useMapEvents({
    click(e) {
      setCoordinates([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
};

const CreateRequestPage = () => {
  const [form, setForm] = useState({
    customer_name: "",
    location: "",
    note: "",
  });
  const [coords, setCoords] = useState([25.276987, 55.296249]); // Default: Dubai
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const parsed = JSON.parse(user);
      setForm((prev) => ({ ...prev, customer_name: parsed.name }));
    }
  }, []);

  useEffect(() => {
    if (coords) {
      setForm((prev) => ({
        ...prev,
        location: `${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`,
      }));
    }
  }, [coords]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords([position.coords.latitude, position.coords.longitude]);
        toast.success("Location updated!");
      },
      () => {
        toast.error("Unable to retrieve your location");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.customer_name.trim() || !form.location.trim() || !form.note.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const storedUser = localStorage.getItem("user");
      const userId = storedUser ? JSON.parse(storedUser).id : null;
      
      await axios.post(`${API_BASE_URL}/requests`, {
        ...form,
        user_id: userId
      });
      toast.success("Request sent successfully!");
      setForm((prev) => ({
        ...prev,
        location: "",
        note: "",
      }));
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 w-full">
      <div className="min-h-[85vh] flex items-center justify-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row border border-gray-100"
        >
          {/* Form Section */}
          <div className="w-full md:w-1/2 p-8 lg:p-12 order-2 md:order-1">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">New Request</h2>
              <p className="text-gray-500">Fill in the details to create a towing request.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-sm font-medium text-gray-700 ml-1 mb-1 block">Customer Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="customer_name"
                      value={form.customer_name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-gray-700 ml-1 mb-1 block">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      readOnly
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-600 cursor-not-allowed focus:outline-none"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-gray-700 ml-1 mb-1 block">Notes</label>
                  <div className="relative">
                    <StickyNote className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                    <textarea
                      name="note"
                      value={form.note}
                      onChange={handleChange}
                      placeholder="Describe your issue or provide landmarks..."
                      rows={4}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2
                  ${
                    loading
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200 hover:-translate-y-0.5"
                  }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" /> Submit Request
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="w-full md:w-1/2 bg-gray-50 relative h-80 md:h-auto order-1 md:order-2 border-b md:border-b-0 md:border-l border-gray-200">
            <MapContainer
              center={coords}
              zoom={13}
              style={{ height: "100%", width: "100%", zIndex: 10 }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={coords} />
              <LocationPicker setCoordinates={setCoords} />
            </MapContainer>

            <div className="absolute top-4 right-4 z-[400]">
               <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="bg-white text-gray-700 p-3 rounded-full shadow-lg hover:bg-gray-100 hover:text-blue-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                title="Use Current Location"
              >
                <Navigation className="w-6 h-6" />
              </button>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 z-[400] bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md border border-gray-200 text-sm text-gray-600 text-center">
              Click on map to pin location or use the GPS button
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateRequestPage;
