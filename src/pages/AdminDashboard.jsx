import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Mail,
  FolderKanban,
  Settings,
  Home,
  Plus,
  Shield,
  Trash2,
  CheckCircle2,
  CreditCard,
} from "lucide-react";
import { deleteMessage, readMessages } from "../utils/messages.js";
import { useAuth } from "../context/AuthContext.jsx";
import { clearHomeContent, getHomeSection, saveHomeSection } from "../utils/homeContent.js";
import { clearServicesContent, getServicesList, saveServicesList } from "../utils/servicesContent.js";
import { getSubscriptions } from "../utils/subscription.js";

const AdminDashboard = () => {
  const { users, updateUserRole, removeUser, currentUser, createUser } = useAuth();
  const [messages, setMessages] = useState(() => readMessages());
  const [activeTab, setActiveTab] = useState("overview");
  const [userForm, setUserForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [homeData, setHomeData] = useState(() => ({
    featured: getHomeSection("featured"),
    list: getHomeSection("list"),
    awards: getHomeSection("awards"),
    location: getHomeSection("location"),
    team: getHomeSection("team"),
    pricing: getHomeSection("pricing"),
  }));
  const [featuredForm, setFeaturedForm] = useState({ cover: "", name: "", total: "" });
  const [featuredEditIndex, setFeaturedEditIndex] = useState(null);
  const [listForm, setListForm] = useState({
    cover: "",
    name: "",
    location: "",
    category: "For Sale",
    price: "",
    type: "",
  });
  const [listEditIndex, setListEditIndex] = useState(null);
  const [awardForm, setAwardForm] = useState({ num: "", name: "" });
  const [awardEditIndex, setAwardEditIndex] = useState(null);
  const [locationForm, setLocationForm] = useState({
    name: "",
    Villas: "",
    Apartments: "",
    Offices: "",
    cover: "",
  });
  const [locationEditIndex, setLocationEditIndex] = useState(null);
  const [teamForm, setTeamForm] = useState({ list: "", cover: "", address: "", name: "" });
  const [teamEditIndex, setTeamEditIndex] = useState(null);
  const [pricingForm, setPricingForm] = useState({
    plan: "",
    price: "",
    ptext: "",
    best: "",
    features: "",
  });
  const [pricingEditIndex, setPricingEditIndex] = useState(null);
  const [imageWarning, setImageWarning] = useState("");
  const [previewImages, setPreviewImages] = useState({
    featured: "",
    list: "",
    location: "",
    team: "",
    services: "",
  });
  const [servicesItems, setServicesItems] = useState(() => getServicesList());
  const [subscriptions, setSubscriptions] = useState(() => getSubscriptions());
  const [servicesForm, setServicesForm] = useState({
    title: "",
    location: "",
    sqft: "",
    beds: "",
    baths: "",
    price: "",
    image: "",
    description: "",
    videoUrl: "",
    gallery: "",
    category: "For Sale",
  });
  const [servicesEditIndex, setServicesEditIndex] = useState(null);

  const parsePrice = (value) => {
    const cleaned = String(value || "").replace(/[^0-9.]/g, "");
    return cleaned ? Number(cleaned) : 0;
  };

  const stats = {
    totalUsers: users.length,
    admins: users.filter((u) => u.role === "admin").length,
    messages: messages.length,
    projects: servicesItems.length,
    payments: subscriptions.length,
    revenue: subscriptions.reduce((sum, s) => sum + parsePrice(s.price), 0),
  };

  useEffect(() => {
    const syncMessages = () => setMessages(readMessages());
    window.addEventListener("messagesUpdated", syncMessages);
    return () => window.removeEventListener("messagesUpdated", syncMessages);
  }, []);

  useEffect(() => {
    const syncHome = () =>
      setHomeData({
        featured: getHomeSection("featured"),
        list: getHomeSection("list"),
        awards: getHomeSection("awards"),
        location: getHomeSection("location"),
        team: getHomeSection("team"),
        pricing: getHomeSection("pricing"),
      });
    window.addEventListener("homeContentUpdated", syncHome);
    return () => window.removeEventListener("homeContentUpdated", syncHome);
  }, []);

  useEffect(() => {
    const syncServices = () => setServicesItems(getServicesList());
    window.addEventListener("servicesUpdated", syncServices);
    return () => window.removeEventListener("servicesUpdated", syncServices);
  }, []);

  useEffect(() => {
    const syncSubscriptions = () => setSubscriptions(getSubscriptions());
    window.addEventListener("subscriptionsUpdated", syncSubscriptions);
    return () => window.removeEventListener("subscriptionsUpdated", syncSubscriptions);
  }, []);


  const handleDeleteMessage = (id) => {
    setMessages(deleteMessage(id));
  };

  const parseFeatures = (text) =>
    text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const lower = line.toLowerCase();
        if (lower.startsWith("no:")) {
          return { status: "no", text: line.slice(3).trim() };
        }
        if (lower.startsWith("yes:")) {
          return { status: "yes", text: line.slice(4).trim() };
        }
        return { status: "yes", text: line };
      });

  const formatFeatures = (list) =>
    (list || [])
      .map((item) => `${item.status === "no" ? "no" : "yes"}:${item.text}`)
      .join("\n");

  const parseGallery = (text) =>
    text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

  const formatGallery = (list) => (list || []).join("\n");

  const updateHomeSection = (key, next) => {
    saveHomeSection(key, next);
    setHomeData((prev) => ({ ...prev, [key]: next }));
  };

  const handleImageSelect = async (file, setter, field = "cover", previewKey) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setImageWarning("Image is too large. Max size is 2MB.");
      return;
    }
    setImageWarning("");
    const dataUrl = await compressImage(file, 1400, 0.7);
    setter((prev) => ({ ...prev, [field]: dataUrl }));
    if (previewKey) {
      setPreviewImages((prev) => ({ ...prev, [previewKey]: dataUrl }));
    }
  };

  const compressImage = (file, maxSize = 1400, quality = 0.7) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const handleAddFeatured = (e) => {
    e.preventDefault();
    if (!featuredForm.cover || !featuredForm.name || !featuredForm.total) return;
    const next =
      featuredEditIndex === null
        ? [...homeData.featured, { ...featuredForm }]
        : homeData.featured.map((item, i) => (i === featuredEditIndex ? { ...featuredForm } : item));
    updateHomeSection("featured", next);
    setFeaturedForm({ cover: "", name: "", total: "" });
    setFeaturedEditIndex(null);
    setPreviewImages((prev) => ({ ...prev, featured: "" }));
  };

  const handleAddList = (e) => {
    e.preventDefault();
    if (!listForm.cover || !listForm.name || !listForm.location || !listForm.price || !listForm.type) return;
    const payload = {
      id: listEditIndex === null ? Date.now() : homeData.list[listEditIndex]?.id || Date.now(),
      cover: listForm.cover,
      name: listForm.name,
      location: listForm.location,
      category: listForm.category,
      price: listForm.price,
      type: listForm.type,
    };
    const next =
      listEditIndex === null
        ? [...homeData.list, payload]
        : homeData.list.map((item, i) => (i === listEditIndex ? payload : item));
    updateHomeSection("list", next);
    setListForm({ cover: "", name: "", location: "", category: "For Sale", price: "", type: "" });
    setListEditIndex(null);
    setPreviewImages((prev) => ({ ...prev, list: "" }));
  };

  const handleAddAward = (e) => {
    e.preventDefault();
    if (!awardForm.num || !awardForm.name) return;
    const next =
      awardEditIndex === null
        ? [...homeData.awards, { ...awardForm }]
        : homeData.awards.map((item, i) => (i === awardEditIndex ? { ...awardForm } : item));
    updateHomeSection("awards", next);
    setAwardForm({ num: "", name: "" });
    setAwardEditIndex(null);
  };

  const handleAddLocation = (e) => {
    e.preventDefault();
    if (!locationForm.name || !locationForm.cover) return;
    const next =
      locationEditIndex === null
        ? [...homeData.location, { ...locationForm }]
        : homeData.location.map((item, i) => (i === locationEditIndex ? { ...locationForm } : item));
    updateHomeSection("location", next);
    setLocationForm({ name: "", Villas: "", Apartments: "", Offices: "", cover: "" });
    setLocationEditIndex(null);
    setPreviewImages((prev) => ({ ...prev, location: "" }));
  };

  const handleAddTeam = (e) => {
    e.preventDefault();
    if (!teamForm.name || !teamForm.cover || !teamForm.address) return;
    const next =
      teamEditIndex === null
        ? [...homeData.team, { ...teamForm }]
        : homeData.team.map((item, i) => (i === teamEditIndex ? { ...teamForm } : item));
    updateHomeSection("team", next);
    setTeamForm({ list: "", cover: "", address: "", name: "" });
    setTeamEditIndex(null);
    setPreviewImages((prev) => ({ ...prev, team: "" }));
  };

  const handleAddPricing = (e) => {
    e.preventDefault();
    if (!pricingForm.plan || !pricingForm.price || !pricingForm.ptext) return;
    const payload = {
      plan: pricingForm.plan,
      price: pricingForm.price,
      ptext: pricingForm.ptext,
      best: pricingForm.best || undefined,
      list: parseFeatures(pricingForm.features),
    };
    const next =
      pricingEditIndex === null
        ? [...homeData.pricing, payload]
        : homeData.pricing.map((item, i) => (i === pricingEditIndex ? payload : item));
    updateHomeSection("pricing", next);
    setPricingForm({ plan: "", price: "", ptext: "", best: "", features: "" });
    setPricingEditIndex(null);
  };

  const handleResetHome = () => {
    clearHomeContent();
    setHomeData({
      featured: getHomeSection("featured"),
      list: getHomeSection("list"),
      awards: getHomeSection("awards"),
      location: getHomeSection("location"),
      team: getHomeSection("team"),
      pricing: getHomeSection("pricing"),
    });
  };

  const updateServices = (next) => {
    saveServicesList(next);
    setServicesItems(next);
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!servicesForm.title || !servicesForm.location || !servicesForm.price || !servicesForm.image) return;
    const payload = {
      id: servicesEditIndex === null ? Date.now() : servicesItems[servicesEditIndex]?.id || Date.now(),
      title: servicesForm.title,
      location: servicesForm.location,
      sqft: servicesForm.sqft,
      beds: servicesForm.beds,
      baths: servicesForm.baths,
      price: servicesForm.price,
      image: servicesForm.image,
      description: servicesForm.description,
      videoUrl: servicesForm.videoUrl,
      gallery: parseGallery(servicesForm.gallery),
      category: servicesForm.category,
    };
    const next =
      servicesEditIndex === null
        ? [...servicesItems, payload]
        : servicesItems.map((item, i) => (i === servicesEditIndex ? payload : item));
    updateServices(next);
    setServicesForm({
      title: "",
      location: "",
      sqft: "",
      beds: "",
      baths: "",
      price: "",
      image: "",
      description: "",
      videoUrl: "",
      gallery: "",
      category: "For Sale",
    });
    setServicesEditIndex(null);
    setPreviewImages((prev) => ({ ...prev, services: "" }));
  };

  const handleResetServices = () => {
    clearServicesContent();
    setServicesItems(getServicesList());
  };

  const exportServices = () => {
    const blob = new Blob([JSON.stringify(servicesItems, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "properties-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importServices = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid");
        updateServices(parsed);
      } catch {
        setImageWarning("Invalid Properties JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const exportHomeContent = () => {
    const payload = {
      featured: homeData.featured,
      list: homeData.list,
      awards: homeData.awards,
      location: homeData.location,
      team: homeData.team,
      pricing: homeData.pricing,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "home-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const normalizeHomeData = (data) => ({
    featured: Array.isArray(data.featured) ? data.featured : [],
    list: Array.isArray(data.list) ? data.list : [],
    awards: Array.isArray(data.awards) ? data.awards : [],
    location: Array.isArray(data.location) ? data.location : [],
    team: Array.isArray(data.team) ? data.team : [],
    pricing: Array.isArray(data.pricing) ? data.pricing : [],
  });

  const applyHomeData = (payload) => {
    const next = normalizeHomeData(payload);
    saveHomeSection("featured", next.featured);
    saveHomeSection("list", next.list);
    saveHomeSection("awards", next.awards);
    saveHomeSection("location", next.location);
    saveHomeSection("team", next.team);
    saveHomeSection("pricing", next.pricing);
    setHomeData(next);
  };

  const handleUserChange = (e) => {
    setUserForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    const result = createUser(userForm);
    if (result.ok) {
      setUserForm({ name: "", email: "", password: "", role: "user" });
    }
  };


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          <aside className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 h-fit sticky top-28">
            <div className="mb-6">
              <div className="text-xs uppercase tracking-widest text-slate-400">Admin</div>
              <div className="text-xl font-black text-slate-900 dark:text-slate-100">
                {currentUser?.name || "Administrator"}
              </div>
              <div className="text-xs text-slate-500 mt-1">Role: Admin</div>
            </div>
            <nav className="space-y-2">
              {[
                { id: "overview", label: "Overview", icon: LayoutDashboard },
                { id: "home", label: "Home Content", icon: Home },
                { id: "users", label: "Users", icon: Users },
                { id: "messages", label: "Messages", icon: Mail },
                { id: "properties", label: "Properties", icon: FolderKanban },
                { id: "payments", label: "Payments", icon: CreditCard },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition ${
                      active
                        ? "bg-green-500 text-white shadow-lg"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="space-y-8">
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { label: "Total Users", value: stats.totalUsers },
                    { label: "Admins", value: stats.admins },
                    { label: "Messages", value: stats.messages },
                    { label: "Properties", value: stats.projects },
                    { label: "Payments", value: stats.payments },
                    { label: "Revenue (USD)", value: stats.revenue.toLocaleString() },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6"
                    >
                      <div className="text-xs uppercase tracking-widest text-slate-400">{card.label}</div>
                      <div className="text-3xl font-black text-slate-900 dark:text-slate-100 mt-2">{card.value}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                  <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Latest Messages</h2>
                  <p className="text-sm text-slate-500 mt-1">Recent messages sent by users.</p>
                  {messages.length === 0 ? (
                    <div className="mt-6 text-slate-500">No messages yet.</div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {messages.slice(0, 4).map((m) => (
                        <div
                          key={m.id}
                          className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800"
                        >
                          <div className="font-semibold text-slate-800 dark:text-slate-200">{m.name}</div>
                          <div className="text-xs text-slate-500">{m.email}</div>
                          <div className="text-sm text-slate-700 dark:text-slate-300 mt-2">{m.message}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === "home" && (
              <div className="space-y-8">
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Featured Property Types</h2>
                      <p className="text-sm text-slate-500 mt-1">Add or update featured cards for the home page.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={exportHomeContent}
                        className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                      >
                        Export JSON
                      </button>
                      <label className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold cursor-pointer">
                        Import JSON
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              try {
                                const parsed = JSON.parse(reader.result);
                                applyHomeData(parsed);
                              } catch {
                                setImageWarning("Invalid JSON file.");
                              }
                            };
                            reader.readAsText(file);
                          }}
                        />
                      </label>
                      <button
                        onClick={handleResetHome}
                        className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
                      >
                        Reset Home Content
                      </button>
                    </div>
                  </div>
                  {imageWarning && (
                    <div className="mt-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">
                      {imageWarning}
                    </div>
                  )}
                  <form onSubmit={handleAddFeatured} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={featuredForm.cover}
                      onChange={(e) => setFeaturedForm((p) => ({ ...p, cover: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageSelect(e.target.files?.[0], setFeaturedForm, "cover", "featured")}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    {previewImages.featured && (
                      <img
                        src={previewImages.featured}
                        alt="Preview"
                        className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                      />
                    )}
                    <input
                      type="text"
                      placeholder="Name"
                      value={featuredForm.name}
                      onChange={(e) => setFeaturedForm((p) => ({ ...p, name: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <input
                      type="text"
                      placeholder="Total (e.g. 122 Property)"
                      value={featuredForm.total}
                      onChange={(e) => setFeaturedForm((p) => ({ ...p, total: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <button
                      type="submit"
                      className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                    >
                      <Plus size={16} />
                      {featuredEditIndex === null ? "Add Featured" : "Save Featured"}
                    </button>
                    {featuredEditIndex !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          setFeaturedForm({ cover: "", name: "", total: "" });
                          setFeaturedEditIndex(null);
                          setPreviewImages((prev) => ({ ...prev, featured: "" }));
                        }}
                        className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </form>
                  <div className="mt-6 space-y-3">
                    {homeData.featured.map((item, index) => (
                      <div
                        key={`${item.name}-${index}`}
                        className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.name}</div>
                          <div className="text-xs text-slate-500">{item.total}</div>
                          <div className="text-xs text-slate-400 break-all">{item.cover}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setFeaturedForm({
                                cover: item.cover || "",
                                name: item.name || "",
                                total: item.total || "",
                              });
                              setFeaturedEditIndex(index);
                            }}
                            className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() =>
                              updateHomeSection(
                                "featured",
                                homeData.featured.filter((_, i) => i !== index)
                              )
                            }
                            className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                          >
                            <Trash2 size={12} className="inline-block mr-1" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                  <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Recent Listings</h2>
                  <p className="text-sm text-slate-500 mt-1">Manage the recent properties list.</p>
                  <form onSubmit={handleAddList} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={listForm.cover}
                      onChange={(e) => setListForm((p) => ({ ...p, cover: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageSelect(e.target.files?.[0], setListForm, "cover", "list")}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    {previewImages.list && (
                      <img
                        src={previewImages.list}
                        alt="Preview"
                        className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                      />
                    )}
                    <input
                      type="text"
                      placeholder="Property Name"
                      value={listForm.name}
                      onChange={(e) => setListForm((p) => ({ ...p, name: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={listForm.location}
                      onChange={(e) => setListForm((p) => ({ ...p, location: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <select
                      value={listForm.category}
                      onChange={(e) => setListForm((p) => ({ ...p, category: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <option value="For Sale">For Sale</option>
                      <option value="For Rent">For Rent</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Price (e.g. $3,700)"
                      value={listForm.price}
                      onChange={(e) => setListForm((p) => ({ ...p, price: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <input
                      type="text"
                      placeholder="Type (e.g. Apartment)"
                      value={listForm.type}
                      onChange={(e) => setListForm((p) => ({ ...p, type: e.target.value }))}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                    <button
                      type="submit"
                      className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                    >
                      <Plus size={16} />
                      {listEditIndex === null ? "Add Listing" : "Save Listing"}
                    </button>
                    {listEditIndex !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          setListForm({
                            cover: "",
                            name: "",
                            location: "",
                            category: "For Sale",
                            price: "",
                            type: "",
                          });
                          setListEditIndex(null);
                          setPreviewImages((prev) => ({ ...prev, list: "" }));
                        }}
                        className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </form>
                  <div className="mt-6 space-y-3">
                    {homeData.list.map((item, index) => (
                      <div
                        key={item.id || index}
                        className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.name}</div>
                          <div className="text-xs text-slate-500">
                            {item.location} · {item.category} · {item.type} · {item.price}
                          </div>
                          <div className="text-xs text-slate-400 break-all">{item.cover}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setListForm({
                                cover: item.cover || "",
                                name: item.name || "",
                                location: item.location || "",
                                category: item.category || "For Sale",
                                price: item.price || "",
                                type: item.type || "",
                              });
                              setListEditIndex(index);
                            }}
                            className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() =>
                              updateHomeSection(
                                "list",
                                homeData.list.filter((_, i) => i !== index)
                              )
                            }
                            className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                          >
                            <Trash2 size={12} className="inline-block mr-1" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                    <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Awards</h2>
                    <form onSubmit={handleAddAward} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Number"
                        value={awardForm.num}
                        onChange={(e) => setAwardForm((p) => ({ ...p, num: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Award Name"
                        value={awardForm.name}
                        onChange={(e) => setAwardForm((p) => ({ ...p, name: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <button
                        type="submit"
                        className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                      >
                        <Plus size={16} />
                        {awardEditIndex === null ? "Add Award" : "Save Award"}
                      </button>
                      {awardEditIndex !== null && (
                        <button
                          type="button"
                          onClick={() => {
                            setAwardForm({ num: "", name: "" });
                            setAwardEditIndex(null);
                          }}
                          className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </form>
                    <div className="mt-6 space-y-3">
                      {homeData.awards.map((item, index) => (
                        <div
                          key={`${item.name}-${index}`}
                          className="flex items-center justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.name}</div>
                            <div className="text-xs text-slate-500">{item.num}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setAwardForm({ num: item.num || "", name: item.name || "" });
                                setAwardEditIndex(index);
                              }}
                              className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                updateHomeSection(
                                  "awards",
                                  homeData.awards.filter((_, i) => i !== index)
                                )
                              }
                              className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                            >
                              <Trash2 size={12} className="inline-block mr-1" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                    <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Locations</h2>
                    <form onSubmit={handleAddLocation} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Name"
                        value={locationForm.name}
                        onChange={(e) => setLocationForm((p) => ({ ...p, name: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Image URL"
                        value={locationForm.cover}
                        onChange={(e) => setLocationForm((p) => ({ ...p, cover: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageSelect(e.target.files?.[0], setLocationForm, "cover", "location")}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      {previewImages.location && (
                        <img
                          src={previewImages.location}
                          alt="Preview"
                          className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                        />
                      )}
                      <input
                        type="text"
                        placeholder="Villas (e.g. 12 Villas)"
                        value={locationForm.Villas}
                        onChange={(e) => setLocationForm((p) => ({ ...p, Villas: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Apartments (e.g. 10 Apartments)"
                        value={locationForm.Apartments}
                        onChange={(e) => setLocationForm((p) => ({ ...p, Apartments: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Offices (e.g. 07 Offices)"
                        value={locationForm.Offices}
                        onChange={(e) => setLocationForm((p) => ({ ...p, Offices: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <button
                        type="submit"
                        className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                      >
                        <Plus size={16} />
                        {locationEditIndex === null ? "Add Location" : "Save Location"}
                      </button>
                      {locationEditIndex !== null && (
                        <button
                          type="button"
                          onClick={() => {
                            setLocationForm({ name: "", Villas: "", Apartments: "", Offices: "", cover: "" });
                            setLocationEditIndex(null);
                            setPreviewImages((prev) => ({ ...prev, location: "" }));
                          }}
                          className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </form>
                    <div className="mt-6 space-y-3">
                      {homeData.location.map((item, index) => (
                        <div
                          key={`${item.name}-${index}`}
                          className="flex items-center justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.name}</div>
                            <div className="text-xs text-slate-500">
                              {item.Villas} · {item.Apartments} · {item.Offices}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setLocationForm({
                                  name: item.name || "",
                                  Villas: item.Villas || "",
                                  Apartments: item.Apartments || "",
                                  Offices: item.Offices || "",
                                  cover: item.cover || "",
                                });
                                setLocationEditIndex(index);
                              }}
                              className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                updateHomeSection(
                                  "location",
                                  homeData.location.filter((_, i) => i !== index)
                                )
                              }
                              className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                            >
                              <Trash2 size={12} className="inline-block mr-1" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                    <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Team</h2>
                    <form onSubmit={handleAddTeam} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Name"
                        value={teamForm.name}
                        onChange={(e) => setTeamForm((p) => ({ ...p, name: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Address"
                        value={teamForm.address}
                        onChange={(e) => setTeamForm((p) => ({ ...p, address: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Listings (e.g. 50)"
                        value={teamForm.list}
                        onChange={(e) => setTeamForm((p) => ({ ...p, list: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Image URL"
                        value={teamForm.cover}
                        onChange={(e) => setTeamForm((p) => ({ ...p, cover: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageSelect(e.target.files?.[0], setTeamForm, "cover", "team")}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      {previewImages.team && (
                        <img
                          src={previewImages.team}
                          alt="Preview"
                          className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                        />
                      )}
                      <button
                        type="submit"
                        className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                      >
                        <Plus size={16} />
                        {teamEditIndex === null ? "Add Team Member" : "Save Team Member"}
                      </button>
                      {teamEditIndex !== null && (
                        <button
                          type="button"
                          onClick={() => {
                            setTeamForm({ list: "", cover: "", address: "", name: "" });
                            setTeamEditIndex(null);
                            setPreviewImages((prev) => ({ ...prev, team: "" }));
                          }}
                          className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </form>
                    <div className="mt-6 space-y-3">
                      {homeData.team.map((item, index) => (
                        <div
                          key={`${item.name}-${index}`}
                          className="flex items-center justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.name}</div>
                            <div className="text-xs text-slate-500">
                              {item.address} · {item.list} Listings
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setTeamForm({
                                  list: item.list || "",
                                  cover: item.cover || "",
                                  address: item.address || "",
                                  name: item.name || "",
                                });
                                setTeamEditIndex(index);
                              }}
                              className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                updateHomeSection(
                                  "team",
                                  homeData.team.filter((_, i) => i !== index)
                                )
                              }
                              className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                            >
                              <Trash2 size={12} className="inline-block mr-1" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                    <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Pricing Plans</h2>
                    <p className="text-sm text-slate-500 mt-1">Add pricing cards and features.</p>
                    <form onSubmit={handleAddPricing} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Plan Name"
                        value={pricingForm.plan}
                        onChange={(e) => setPricingForm((p) => ({ ...p, plan: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Price (e.g. 49)"
                        value={pricingForm.price}
                        onChange={(e) => setPricingForm((p) => ({ ...p, price: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Price Text"
                        value={pricingForm.ptext}
                        onChange={(e) => setPricingForm((p) => ({ ...p, ptext: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <input
                        type="text"
                        placeholder="Best Label (optional)"
                        value={pricingForm.best}
                        onChange={(e) => setPricingForm((p) => ({ ...p, best: e.target.value }))}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      />
                      <textarea
                        rows="4"
                        placeholder="Features (one per line). Use 'yes:' or 'no:' prefix."
                        value={pricingForm.features}
                        onChange={(e) => setPricingForm((p) => ({ ...p, features: e.target.value }))}
                        className="md:col-span-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                      ></textarea>
                      <button
                        type="submit"
                        className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                      >
                        <Plus size={16} />
                        {pricingEditIndex === null ? "Add Plan" : "Save Plan"}
                      </button>
                      {pricingEditIndex !== null && (
                        <button
                          type="button"
                          onClick={() => {
                            setPricingForm({ plan: "", price: "", ptext: "", best: "", features: "" });
                            setPricingEditIndex(null);
                          }}
                          className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </form>
                    <div className="mt-6 space-y-3">
                      {homeData.pricing.map((item, index) => (
                        <div
                          key={`${item.plan}-${index}`}
                          className="flex items-center justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                              {item.plan} · ${item.price}
                            </div>
                            <div className="text-xs text-slate-500">{item.ptext}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setPricingForm({
                                  plan: item.plan || "",
                                  price: item.price || "",
                                  ptext: item.ptext || "",
                                  best: item.best || "",
                                  features: formatFeatures(item.list),
                                });
                                setPricingEditIndex(index);
                              }}
                              className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                updateHomeSection(
                                  "pricing",
                                  homeData.pricing.filter((_, i) => i !== index)
                                )
                              }
                              className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                            >
                              <Trash2 size={12} className="inline-block mr-1" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "properties" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Properties</h2>
                  <p className="text-sm text-slate-500 mt-1">Manage properties shown on the Properties page.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={exportServices}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                    >
                      Export JSON
                    </button>
                    <label className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold cursor-pointer">
                      Import JSON
                      <input
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={(e) => importServices(e.target.files?.[0])}
                      />
                    </label>
                    <button
                      onClick={handleResetServices}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
                    >
                      Reset Properties
                    </button>
                  </div>
                </div>

                {imageWarning && (
                  <div className="mt-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">
                    {imageWarning}
                  </div>
                )}

                <form onSubmit={handleAddService} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Title"
                    value={servicesForm.title}
                    onChange={(e) => setServicesForm((p) => ({ ...p, title: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={servicesForm.location}
                    onChange={(e) => setServicesForm((p) => ({ ...p, location: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    placeholder="Price"
                    value={servicesForm.price}
                    onChange={(e) => setServicesForm((p) => ({ ...p, price: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    placeholder="Sqft"
                    value={servicesForm.sqft}
                    onChange={(e) => setServicesForm((p) => ({ ...p, sqft: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    placeholder="Beds"
                    value={servicesForm.beds}
                    onChange={(e) => setServicesForm((p) => ({ ...p, beds: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    placeholder="Baths"
                    value={servicesForm.baths}
                    onChange={(e) => setServicesForm((p) => ({ ...p, baths: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <select
                    value={servicesForm.category}
                    onChange={(e) => setServicesForm((p) => ({ ...p, category: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={servicesForm.image}
                    onChange={(e) => setServicesForm((p) => ({ ...p, image: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageSelect(e.target.files?.[0], setServicesForm, "image", "services")
                      }
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                    />
                  <input
                    type="text"
                    placeholder="Video URL (YouTube embed)"
                    value={servicesForm.videoUrl}
                    onChange={(e) => setServicesForm((p) => ({ ...p, videoUrl: e.target.value }))}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <textarea
                    rows={3}
                    placeholder="Description"
                    value={servicesForm.description}
                    onChange={(e) => setServicesForm((p) => ({ ...p, description: e.target.value }))}
                    className="md:col-span-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <textarea
                    rows={4}
                    placeholder="Gallery URLs (one per line)"
                    value={servicesForm.gallery}
                    onChange={(e) => setServicesForm((p) => ({ ...p, gallery: e.target.value }))}
                    className="md:col-span-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  {previewImages.services && (
                    <img
                      src={previewImages.services}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                    />
                  )}
                  <button
                    type="submit"
                    className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                  >
                    {servicesEditIndex === null ? "Add Property" : "Save Property"}
                  </button>
                  {servicesEditIndex !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setServicesForm({
                          title: "",
                          location: "",
                          sqft: "",
                          beds: "",
                          baths: "",
                          price: "",
                          image: "",
                          description: "",
                          videoUrl: "",
                          gallery: "",
                          category: "For Sale",
                        });
                        setServicesEditIndex(null);
                        setPreviewImages((prev) => ({ ...prev, services: "" }));
                      }}
                      className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                    >
                      Cancel Edit
                    </button>
                  )}
                </form>

                <div className="mt-6 space-y-3">
                  {servicesItems.map((item, index) => (
                    <div
                      key={item.id || index}
                      className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-2xl p-4"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.location} · {item.category} · {item.price}
                        </div>
                        <div className="text-xs text-slate-400 break-all">{item.image}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setServicesForm({
                              title: item.title || "",
                              location: item.location || "",
                              sqft: item.sqft || "",
                              beds: item.beds || "",
                              baths: item.baths || "",
                              price: item.price || "",
                              image: item.image || "",
                              description: item.description || "",
                              videoUrl: item.videoUrl || "",
                              gallery: formatGallery(item.gallery),
                              category: item.category || "For Sale",
                            });
                            setServicesEditIndex(index);
                            setPreviewImages((prev) => ({ ...prev, services: item.image || "" }));
                          }}
                          className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => updateServices(servicesItems.filter((_, i) => i !== index))}
                          className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Registered Users</h2>
                <p className="text-sm text-slate-500 mt-1">Manage user roles and access.</p>

                <form onSubmit={handleCreateUser} className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    name="name"
                    value={userForm.name}
                    onChange={handleUserChange}
                    placeholder="Full name"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="email"
                    name="email"
                    value={userForm.email}
                    onChange={handleUserChange}
                    placeholder="Email"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    name="password"
                    value={userForm.password}
                    onChange={handleUserChange}
                    placeholder="Password"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <select
                    name="role"
                    value={userForm.role}
                    onChange={handleUserChange}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button
                    type="submit"
                    className="md:col-span-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                  >
                    Create User
                  </button>
                </form>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[
                    { title: "Admins", data: users.filter((u) => u.role === "admin") },
                    { title: "Users", data: users.filter((u) => u.role !== "admin") },
                  ].map((group) => (
                    <div key={group.title} className="border border-slate-100 dark:border-slate-800 rounded-2xl p-4">
                      <div className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3">{group.title}</div>
                      {group.data.length === 0 ? (
                        <div className="text-xs text-slate-500">No {group.title.toLowerCase()}.</div>
                      ) : (
                        <div className="space-y-2">
                          {group.data.map((u) => (
                            <div
                              key={u.id}
                              className="flex items-center justify-between gap-3 border border-slate-100 dark:border-slate-800 rounded-xl px-3 py-2"
                            >
                              <div>
                                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{u.name}</div>
                                <div className="text-xs text-slate-500">{u.email}</div>
                              </div>
                              <div className="flex items-center gap-2">
                                {u.role !== "admin" ? (
                                  <button
                                    onClick={() => updateUserRole(u.id, "admin")}
                                    className="px-3 py-1 rounded-lg bg-green-500 text-white text-xs font-semibold"
                                  >
                                    Make Admin
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => updateUserRole(u.id, "user")}
                                    disabled={currentUser?.id === u.id}
                                    className="px-3 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-50"
                                  >
                                    Make User
                                  </button>
                                )}
                                <button
                                  onClick={() => removeUser(u.id)}
                                  disabled={currentUser?.id === u.id}
                                  className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold disabled:opacity-50"
                                >
                                  <Trash2 size={12} className="inline-block mr-1" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 overflow-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="text-left text-slate-500">
                        <th className="pb-3">Name</th>
                        <th className="pb-3">Email</th>
                        <th className="pb-3">Role</th>
                        <th className="pb-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-t border-slate-100 dark:border-slate-800">
                          <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">{u.name}</td>
                          <td className="py-3 text-slate-600 dark:text-slate-300">{u.email}</td>
                          <td className="py-3">
                            <span
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                                u.role === "admin"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              <Shield size={12} />
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 flex items-center gap-2">
                            {u.role !== "admin" ? (
                              <button
                                onClick={() => updateUserRole(u.id, "admin")}
                                className="px-3 py-1 rounded-lg bg-green-500 text-white text-xs font-semibold"
                              >
                                Make Admin
                              </button>
                            ) : (
                              <button
                                onClick={() => updateUserRole(u.id, "user")}
                                disabled={currentUser?.id === u.id}
                                className="px-3 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-50"
                              >
                                Make User
                              </button>
                            )}
                            <button
                              onClick={() => removeUser(u.id)}
                              disabled={currentUser?.id === u.id}
                              className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold disabled:opacity-50"
                            >
                              <Trash2 size={12} className="inline-block mr-1" />
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "messages" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Messages</h2>
                <p className="text-sm text-slate-500 mt-1">All messages stored in local storage.</p>
                {messages.length === 0 ? (
                  <div className="mt-6 text-slate-500">No messages yet.</div>
                ) : (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">{m.name}</div>
                          <button
                            onClick={() => handleDeleteMessage(m.id)}
                            className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                          >
                            <Trash2 size={12} className="inline-block mr-1" />
                            Delete
                          </button>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{m.email}</div>
                        {m.phone && <div className="text-xs text-slate-500 mt-1">{m.phone}</div>}
                        {m.agentName && (
                          <div className="text-xs text-slate-500 mt-2">Agent: {m.agentName}</div>
                        )}
                        {m.propertyTitle && (
                          <div className="text-xs text-slate-500 mt-1">Property: {m.propertyTitle}</div>
                        )}
                        <p className="text-sm text-slate-700 dark:text-slate-300 mt-3">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "payments" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Payments</h2>
                    <p className="text-sm text-slate-500 mt-1">Mock subscriptions from the pricing checkout.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-slate-500">
                      Total paid:
                      <span className="ml-2 font-bold text-slate-900 dark:text-slate-100">
                        ${stats.revenue.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-sm text-slate-500">
                      Payments:
                      <span className="ml-2 font-bold text-slate-900 dark:text-slate-100">
                        {stats.payments}
                      </span>
                    </div>
                  </div>
                </div>

                {subscriptions.length === 0 ? (
                  <div className="mt-6 text-slate-500">No payments yet.</div>
                ) : (
                  <div className="mt-6 overflow-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500">
                          <th className="pb-3">Name</th>
                          <th className="pb-3">Email</th>
                          <th className="pb-3">Plan</th>
                          <th className="pb-3">Amount</th>
                          <th className="pb-3">Method</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subscriptions.map((s) => (
                          <tr key={s.id} className="border-t border-slate-100 dark:border-slate-800">
                            <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">
                              {s.name || "N/A"}
                            </td>
                            <td className="py-3 text-slate-600 dark:text-slate-300">
                              {s.email || "N/A"}
                            </td>
                            <td className="py-3 text-slate-700 dark:text-slate-200">
                              {s.plan || "Plan"}
                            </td>
                            <td className="py-3 font-semibold text-slate-800 dark:text-slate-100">
                              ${parsePrice(s.price).toLocaleString()}
                            </td>
                            <td className="py-3 text-slate-600 dark:text-slate-300">
                              {(s.method || "N/A").toUpperCase()}
                            </td>
                            <td className="py-3 text-slate-600 dark:text-slate-300">
                              {s.createdAt ? new Date(s.createdAt).toLocaleString() : "N/A"}
                            </td>
                            <td className="py-3">
                              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                                {s.status || "active"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === "projects" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Projects</h2>
                <p className="text-sm text-slate-500 mt-1">Create and manage local projects.</p>

                <form onSubmit={handleAddProject} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleProjectChange}
                    placeholder="Project title"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    name="owner"
                    value={form.owner}
                    onChange={handleProjectChange}
                    placeholder="Owner"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    name="budget"
                    value={form.budget}
                    onChange={handleProjectChange}
                    placeholder="Budget"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <button
                    type="submit"
                    className="md:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                  >
                    <Plus size={16} />
                    Add Project
                  </button>
                </form>

                {projects.length === 0 ? (
                  <div className="mt-6 text-slate-500">No projects yet.</div>
                ) : (
                  <div className="mt-6 space-y-4">
                    {projects.map((p) => (
                      <div
                        key={p.id}
                        className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                      >
                        <div>
                          <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                            {p.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            Owner: {p.owner} · Budget: {p.budget}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              p.status === "Completed"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {p.status}
                          </span>
                          <button
                            onClick={() =>
                              handleProjectStatus(p.id, p.status === "Active" ? "Completed" : "Active")
                            }
                            className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                          >
                            <CheckCircle2 size={12} className="inline-block mr-1" />
                            Toggle
                          </button>
                          <button
                            onClick={() => handleRemoveProject(p.id)}
                            className="px-3 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-semibold"
                          >
                            <Trash2 size={12} className="inline-block mr-1" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">Settings</h2>
                <p className="text-sm text-slate-500 mt-1">Basic admin settings placeholder.</p>
                <div className="mt-6 text-sm text-slate-600 dark:text-slate-300">
                  You can add more admin controls here later (site settings, permissions, etc).
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
