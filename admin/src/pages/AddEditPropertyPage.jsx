import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  UploadCloud, 
  X, 
  AlertCircle, 
  Loader2, 
  Building2 
} from 'lucide-react';
import { 
  fetchAdminProperties, 
  saveProperty, 
  compressAndUploadImage 
} from '../services/adminService';
import { 
  CHENNAI_LOCATIONS, 
  PROJECT_CATEGORIES,
  PROPERTY_TYPES, 
  POSSESSION_STATUSES, 
  FACING_OPTIONS, 
  AMENITIES_CATALOG, 
  formatIndianCurrency 
} from '../utils/constants';

const INITIAL_FORM = {
  title: '',
  slug: '',
  tagline: '',
  builder: '',
  builderLogo: '',
  builderDescription: '',
  location: CHENNAI_LOCATIONS[0],
  projectCategory: PROJECT_CATEGORIES[0],
  type: PROPERTY_TYPES[0],
  price: 10000000,
  priceDisplay: '₹1.00 Cr',
  pricePerSqft: '',
  bhk: '3 BHK',
  unitSizeDisplay: '',
  builtUpArea: 1500,
  carpetArea: 1200,
  possessionStatus: 'Ready to Move',
  possessionDate: '',
  furnishing: 'Semi-Furnished',
  facing: 'East',
  floor: '5th of 12 Floors',
  projectSize: '',
  totalFloors: '',
  towers: '',
  towerName: '',
  reraId: '',
  brochureUrl: '',
  cardImage: '',
  overviewTitle: '',
  featuresIntro: '',
  featured: false,
  active: true,
  overview: '',
  amenities: ['24/7 Security', 'Power Backup', 'Covered Car Parking'],
  quickDistances: [],
  features: [],
  proximity: [],
  faqs: [],
  customSections: [],
  images: []
};

export default function AddEditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [pageLoading, setPageLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [customAmenityInput, setCustomAmenityInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [landmarkInput, setLandmarkInput] = useState('');
  const [distanceInput, setDistanceInput] = useState('');
  const [proximityCategoryInput, setProximityCategoryInput] = useState('');
  const [quickDistLabel, setQuickDistLabel] = useState('');
  const [quickDistValue, setQuickDistValue] = useState('');
  const [faqQuestionInput, setFaqQuestionInput] = useState('');
  const [faqAnswerInput, setFaqAnswerInput] = useState('');
  const [customSectionTitle, setCustomSectionTitle] = useState('');
  const [customSectionContent, setCustomSectionContent] = useState('');
  const [builderLogoUploading, setBuilderLogoUploading] = useState(false);
  const [availableLocations, setAvailableLocations] = useState(CHENNAI_LOCATIONS);
  const [errorMessage, setErrorMessage] = useState('');

  const handleAddFeature = () => {
    const trimmed = featureInput.trim();
    if (!trimmed) return;
    setFormData(prev => ({
      ...prev,
      features: [...(prev.features || []), trimmed]
    }));
    setFeatureInput('');
  };

  const handleRemoveFeature = (idx) => {
    setFormData(prev => ({
      ...prev,
      features: (prev.features || []).filter((_, i) => i !== idx)
    }));
  };

  const handleAddProximity = () => {
    const landmark = landmarkInput.trim();
    const distance = distanceInput.trim();
    const category = proximityCategoryInput.trim();
    if (!landmark) return;
    const entry = category ? { category, landmark, distance } : { landmark, distance };
    setFormData(prev => ({
      ...prev,
      proximity: [...(prev.proximity || []), entry]
    }));
    setLandmarkInput('');
    setDistanceInput('');
  };

  const handleAddQuickDistance = () => {
    const label = quickDistLabel.trim();
    const distance = quickDistValue.trim();
    if (!label || !distance) return;
    setFormData(prev => ({
      ...prev,
      quickDistances: [...(prev.quickDistances || []), { label, distance }]
    }));
    setQuickDistLabel('');
    setQuickDistValue('');
  };

  const handleRemoveQuickDistance = (idx) => {
    setFormData(prev => ({
      ...prev,
      quickDistances: (prev.quickDistances || []).filter((_, i) => i !== idx)
    }));
  };

  const handleRemoveProximity = (idx) => {
    setFormData(prev => ({
      ...prev,
      proximity: (prev.proximity || []).filter((_, i) => i !== idx)
    }));
  };

  const handleAddFaq = () => {
    const question = faqQuestionInput.trim();
    const answer = faqAnswerInput.trim();
    if (!question || !answer) return;
    setFormData(prev => ({
      ...prev,
      faqs: [...(prev.faqs || []), { question, answer }]
    }));
    setFaqQuestionInput('');
    setFaqAnswerInput('');
  };

  const handleRemoveFaq = (idx) => {
    setFormData(prev => ({
      ...prev,
      faqs: (prev.faqs || []).filter((_, i) => i !== idx)
    }));
  };

  const handleAddCustomSection = () => {
    const title = customSectionTitle.trim();
    const content = customSectionContent.trim();
    if (!title || !content) return;
    setFormData(prev => ({
      ...prev,
      customSections: [...(prev.customSections || []), { title, content }]
    }));
    setCustomSectionTitle('');
    setCustomSectionContent('');
  };

  const handleUpdateCustomSection = (idx, field, value) => {
    setFormData(prev => ({
      ...prev,
      customSections: (prev.customSections || []).map((sec, i) =>
        i === idx ? { ...sec, [field]: value } : sec
      )
    }));
  };

  const handleRemoveCustomSection = (idx) => {
    setFormData(prev => ({
      ...prev,
      customSections: (prev.customSections || []).filter((_, i) => i !== idx)
    }));
  };

  const handleBuilderLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBuilderLogoUploading(true);
    try {
      const url = await compressAndUploadImage(file, { type: 'avatar' });
      setFormData(prev => ({ ...prev, builderLogo: url }));
    } catch (err) {
      setErrorMessage('Failed to upload builder logo: ' + err.message);
    } finally {
      setBuilderLogoUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleAddCustomAmenity = () => {
    const trimmed = customAmenityInput.trim();
    if (!trimmed) return;
    if (!(formData.amenities || []).includes(trimmed)) {
      setFormData(prev => ({
        ...prev,
        amenities: [...(prev.amenities || []), trimmed]
      }));
    }
    setCustomAmenityInput('');
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, trimmed]
    }));
    setImageUrlInput('');
  };

  // Load existing property data & dynamic micro-markets
  useEffect(() => {
    async function initPageData() {
      try {
        if (isEditing) setPageLoading(true);
        const allProps = await fetchAdminProperties();

        // Dynamically extract all existing micro-markets from live properties
        const liveLocations = Array.from(new Set([
          ...CHENNAI_LOCATIONS,
          ...allProps.map(p => p.location?.trim()).filter(Boolean)
        ])).sort((a, b) => a.localeCompare(b));
        setAvailableLocations(liveLocations);

        if (id) {
          const found = allProps.find(p => p.id === id || p.slug === id);
          if (found) {
            setFormData({
              ...INITIAL_FORM,
              ...found,
              active: found.active !== false && found.isActive !== false,
              priceDisplay: found.priceDisplay || formatIndianCurrency(found.price || 10000000)
            });
          } else {
            setErrorMessage('Property listing not found.');
          }
        }
      } catch (err) {
        console.error('Failed to load property/locations:', err);
        if (isEditing) {
          setErrorMessage('Could not load property details: ' + err.message);
        }
      } finally {
        setPageLoading(false);
      }
    }
    initPageData();
  }, [id, isEditing]);

  const handleTitleChange = (e) => {
    const val = e.target.value;
    const autoSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    setFormData(prev => ({
      ...prev,
      title: val,
      slug: prev.slug === '' || !isEditing ? autoSlug : prev.slug
    }));
  };

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setFormData(prev => ({
      ...prev,
      price: val,
      priceDisplay: (!prev.priceDisplay || prev.priceDisplay === formatIndianCurrency(prev.price))
        ? formatIndianCurrency(val)
        : prev.priceDisplay
    }));
  };

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists 
          ? prev.amenities.filter(a => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageUploading(true);
    setErrorMessage('');
    try {
      const uploadedUrls = [];
      for (let i = 0; i < files.length; i++) {
        setUploadStatus(`WebP optimizing & uploading (${i + 1}/${files.length})...`);
        const url = await compressAndUploadImage(files[i], { type: 'property' });
        uploadedUrls.push(url);
      }
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to optimize and upload image. Please try again.');
    } finally {
      setImageUploading(false);
      setUploadStatus('');
      if (e.target) e.target.value = '';
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.title.trim()) {
      setErrorMessage('Property title is required.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!formData.slug.trim()) {
      setErrorMessage('Property URL slug is required.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (formData.images.length === 0) {
      setErrorMessage('Please upload or attach at least 1 image.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      setSubmitting(true);
      await saveProperty({
        ...formData,
        description: formData.overview || formData.description || '',
        id: isEditing ? id : undefined,
        priceDisplay: formData.priceDisplay?.trim() || formatIndianCurrency(formData.price)
      });
      navigate('/properties');
    } catch (err) {
      console.error('Save property failed:', err);
      setErrorMessage('Failed to save property: ' + err.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-[#A88548] animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading property details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      
      {/* 1. Sticky / Top Action Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sticky top-16 md:top-4 z-20">
        <div className="flex items-center gap-3">
          <Link
            to="/properties"
            className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
            title="Back to Properties"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 bg-[#A88548]/10 rounded text-[#A88548]">
                <Building2 className="w-4 h-4" />
              </span>
              <h1 className="text-lg sm:text-xl font-serif font-bold text-slate-900">
                {isEditing ? `Edit: ${formData.title || 'Property Listing'}` : 'Add New Property Listing'}
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing ? 'Update specifications and real-time website status' : 'Enter project specs, upload WebP compressed imagery, and publish'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          <Link
            to="/properties"
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </Link>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || imageUploading}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold bg-gold-metallic text-white shadow-sm transition-all disabled:opacity-50 active:scale-95"
          >
            {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{isEditing ? 'Save Changes' : 'Create Listing'}</span>
          </button>
        </div>
      </div>

      {/* Error Notice */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2 shadow-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Full Page Form Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Section 1: Basic Information & Pricing */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">1. Project Overview & Pricing</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Property Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sovereign Bay Luxury 4 BHK Villa"
                value={formData.title}
                onChange={handleTitleChange}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                URL Slug
              </label>
              <input
                type="text"
                required
                placeholder="sovereign-bay-villa"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-100 border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Marketing Tagline / Subtitle
            </label>
            <input
              type="text"
              placeholder="e.g. Unobstructed Bay of Bengal sea views with private plunge pool and 2-car covered garage."
              value={formData.tagline}
              onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50/50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Chennai Micro-Market *
              </label>
              <div className="relative">
                <input
                  type="text"
                  list="chennai-micro-markets"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Select or type micro-market"
                  required
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
                />
                <datalist id="chennai-micro-markets">
                  {availableLocations.map(loc => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Pick existing or type any new area</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Property Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              >
                {PROPERTY_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Base Price in INR (₹) *
                </label>
              </div>
              <input
                type="number"
                required
                step="50000"
                placeholder="4100000"
                value={formData.price}
                onChange={handlePriceChange}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548] font-mono"
              />
              <span className="text-[10px] text-slate-400 block mt-1">Used for price filters & sliders</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Price Display Label *
                </label>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, priceDisplay: formatIndianCurrency(prev.price) }))}
                  className="text-[10px] font-semibold text-[#A88548] hover:underline"
                  title="Format automatically from Base Price"
                >
                  Auto-sync
                </button>
              </div>
              <input
                type="text"
                required
                placeholder="e.g. ₹41 Lakh - ₹2.20 Cr"
                value={formData.priceDisplay}
                onChange={(e) => setFormData(prev => ({ ...prev, priceDisplay: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548] font-semibold text-[#7D5D2A]"
              />
              <span className="text-[10px] text-slate-400 block mt-1">Shown to website visitors</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Project Category
              </label>
              <select
                value={formData.projectCategory}
                onChange={(e) => setFormData(prev => ({ ...prev, projectCategory: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              >
                {PROJECT_CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Price Per Sq.Ft
              </label>
              <input
                type="text"
                placeholder="e.g. 8200/- Per Sq.ft"
                value={formData.pricePerSqft}
                onChange={(e) => setFormData(prev => ({ ...prev, pricePerSqft: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Unit Size Range (Card Display)
              </label>
              <input
                type="text"
                placeholder="e.g. 954 - 2,127 Sq.ft"
                value={formData.unitSizeDisplay}
                onChange={(e) => setFormData(prev => ({ ...prev, unitSizeDisplay: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Specifications & Configuration */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">2. Physical Specifications & Sanctions</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                BHK Config
              </label>
              <input
                type="text"
                placeholder="e.g. 3 BHK"
                value={formData.bhk}
                onChange={(e) => setFormData(prev => ({ ...prev, bhk: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Built-Up Area (sq.ft)
              </label>
              <input
                type="number"
                placeholder="1500"
                value={formData.builtUpArea}
                onChange={(e) => setFormData(prev => ({ ...prev, builtUpArea: Number(e.target.value) }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Carpet Area (sq.ft)
              </label>
              <input
                type="number"
                placeholder="1200"
                value={formData.carpetArea}
                onChange={(e) => setFormData(prev => ({ ...prev, carpetArea: Number(e.target.value) }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Possession Status
              </label>
              <select
                value={formData.possessionStatus}
                onChange={(e) => setFormData(prev => ({ ...prev, possessionStatus: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              >
                {POSSESSION_STATUSES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Facing Orientation
              </label>
              <select
                value={formData.facing}
                onChange={(e) => setFormData(prev => ({ ...prev, facing: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              >
                {FACING_OPTIONS.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Floor Position
              </label>
              <input
                type="text"
                placeholder="e.g. 5th of 14 Floors"
                value={formData.floor}
                onChange={(e) => setFormData(prev => ({ ...prev, floor: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                TNRERA Sanction Number
              </label>
              <input
                type="text"
                placeholder="e.g. TN/29/Building/0088/2024"
                value={formData.reraId}
                onChange={(e) => setFormData(prev => ({ ...prev, reraId: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Project Size (e.g. Acres)
              </label>
              <input
                type="text"
                placeholder="e.g. 5 Acres"
                value={formData.projectSize || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, projectSize: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Total Floors
              </label>
              <input
                type="text"
                placeholder="e.g. Basement + Partial Stilt + 5 Floors"
                value={formData.totalFloors}
                onChange={(e) => setFormData(prev => ({ ...prev, totalFloors: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                No. of Towers / Blocks
              </label>
              <input
                type="text"
                placeholder="e.g. A, B, C, D & E"
                value={formData.towers}
                onChange={(e) => setFormData(prev => ({ ...prev, towers: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Possession Date
              </label>
              <input
                type="text"
                placeholder="e.g. October 2031"
                value={formData.possessionDate}
                onChange={(e) => setFormData(prev => ({ ...prev, possessionDate: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Tower Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Radiance Majestic"
                value={formData.towerName || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, towerName: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Brochure Download URL (Optional PDF)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={formData.brochureUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, brochureUrl: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Overview Section Heading (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Radiance Everbloom, Noombal Chennai | 2, 2.5, 3 & 4 BHK Apartments"
                value={formData.overviewTitle || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, overviewTitle: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Outer Card Thumbnail URL (Optional)
              </label>
              <input
                type="url"
                placeholder="Defaults to first gallery image if empty"
                value={formData.cardImage || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, cardImage: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Detailed Architecture & Builder Overview
            </label>
            <textarea
              rows={4}
              placeholder="Describe architectural highlights, ventilation, Italian marble finishes, builder pedigree, and neighborhood highlights..."
              value={formData.overview}
              onChange={(e) => setFormData(prev => ({ ...prev, overview: e.target.value }))}
              className="w-full text-xs sm:text-sm p-3.5 bg-slate-50/50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548] leading-relaxed"
            />
          </div>
        </div>

        {/* Section 2B: Builder Profile */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">2B. Builder / Developer Profile</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Builder Name
              </label>
              <input
                type="text"
                placeholder="e.g. Radiance"
                value={formData.builder}
                onChange={(e) => setFormData(prev => ({ ...prev, builder: e.target.value }))}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Builder Logo (URL or Upload)
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.builderLogo}
                  onChange={(e) => setFormData(prev => ({ ...prev, builderLogo: e.target.value }))}
                  className="flex-1 text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
                />
                <label className="px-3 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer whitespace-nowrap">
                  {builderLogoUploading ? 'Uploading...' : 'Upload'}
                  <input type="file" accept="image/*" onChange={handleBuilderLogoUpload} className="hidden" disabled={builderLogoUploading} />
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Builder Description
            </label>
            <textarea
              rows={3}
              placeholder="About the developer, track record, delivered projects..."
              value={formData.builderDescription}
              onChange={(e) => setFormData(prev => ({ ...prev, builderDescription: e.target.value }))}
              className="w-full text-xs sm:text-sm p-3.5 bg-slate-50/50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548] leading-relaxed"
            />
          </div>
        </div>

        {/* Section 3: Amenities & Features */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">3. Verified Amenities & Infrastructure</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Select from standard amenities or add custom project-specific facilities</p>
            </div>
            <span className="text-xs text-slate-500 font-medium">{(formData.amenities || []).length} selected</span>
          </div>

          {/* Active Amenities Tag Chips (with 1-click remove) */}
          {(formData.amenities || []).length > 0 && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Currently Active on Listing ({(formData.amenities || []).length}):
              </span>
              <div className="flex flex-wrap gap-2">
                {formData.amenities.map(a => (
                  <span 
                    key={a} 
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-[#A88548]/40 text-slate-900 text-xs font-semibold shadow-2xs"
                  >
                    <span>{a}</span>
                    <button
                      type="button"
                      onClick={() => handleAmenityToggle(a)}
                      className="p-0.5 rounded-full hover:bg-red-100 text-slate-400 hover:text-red-700 transition-colors"
                      title={`Remove "${a}"`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Quick Checklist (Standard Catalog + Any Custom Amenities) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {Array.from(new Set([...AMENITIES_CATALOG, ...(formData.amenities || [])])).map((amenity) => {
              const isChecked = (formData.amenities || []).includes(amenity);
              return (
                <label 
                  key={amenity}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition-all duration-150 ${
                    isChecked 
                      ? 'bg-amber-50/70 border-[#A88548]/50 text-slate-900 font-semibold shadow-2xs' 
                      : 'bg-slate-50/60 border-slate-200 text-slate-600 hover:bg-slate-100/80'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="h-4 w-4 rounded border-slate-300 text-[#A88548] focus:ring-[#A88548]"
                  />
                  <span className="truncate">{amenity}</span>
                </label>
              );
            })}
          </div>

          {/* Add Custom Amenity Input */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
              Add Custom Amenity or Special Facility
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="e.g. Squash Court, Rooftop Helipad, Beach Access, Private Plunge Pool..."
                value={customAmenityInput}
                onChange={(e) => setCustomAmenityInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomAmenity();
                  }
                }}
                className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
              <button
                type="button"
                onClick={handleAddCustomAmenity}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors shadow-2xs whitespace-nowrap"
              >
                + Add Amenity
              </button>
            </div>
          </div>
        </div>

        {/* Section 3B: Project Features (Bullet List) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">3B. Project Features (Highlights)</span>
            <span className="text-xs text-slate-500 font-medium">{(formData.features || []).length} items</span>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Features Intro Line (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Radiance Majestic offers a plethora of amenities designed to enhance the living experience..."
              value={formData.featuresIntro || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, featuresIntro: e.target.value }))}
              className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#A88548]"
            />
          </div>

          {(formData.features || []).length > 0 && (
            <ul className="space-y-2">
              {formData.features.map((feat, idx) => (
                <li key={idx} className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800">
                  <span>• {feat}</span>
                  <button type="button" onClick={() => handleRemoveFeature(idx)} className="text-slate-400 hover:text-red-600">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="e.g. 6-acre premium residential development"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddFeature();
                }
              }}
              className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <button
              type="button"
              onClick={handleAddFeature}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              + Add Feature
            </button>
          </div>
        </div>

        {/* Section 3C: Location Advantages / Proximity */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">3C. Quick Distance Icons & Location Advantages</span>
            <span className="text-xs text-slate-500 font-medium">{(formData.proximity || []).length} landmarks</span>
          </div>

          {/* Quick Distance Icons Strip */}
          <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 space-y-2.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Quick Distance Icons (Optional — e.g. Bus Stand : 1 Km, Hospital : 1 Km)
            </span>
            {(formData.quickDistances || []).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.quickDistances.map((qd, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs">
                    <span>{qd.label} : <strong className="text-[#7D5D2A]">{qd.distance}</strong></span>
                    <button type="button" onClick={() => handleRemoveQuickDistance(idx)} className="text-slate-400 hover:text-red-600">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                placeholder="Place (e.g. Bus Stand, Railway Station, Hospital, ATM, School)"
                value={quickDistLabel}
                onChange={(e) => setQuickDistLabel(e.target.value)}
                className="sm:col-span-6 text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#A88548]"
              />
              <input
                type="text"
                placeholder="Distance (e.g. 1 Km)"
                value={quickDistValue}
                onChange={(e) => setQuickDistValue(e.target.value)}
                className="sm:col-span-4 text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#A88548]"
              />
              <button
                type="button"
                onClick={handleAddQuickDistance}
                className="sm:col-span-2 px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg"
              >
                + Add Icon
              </button>
            </div>
          </div>

          {(formData.proximity || []).length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {formData.proximity.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <span className="text-slate-800 font-medium truncate">
                    {item.category ? <span className="text-slate-500">[{item.category}] </span> : null}
                    {item.landmark} — <strong className="text-[#7D5D2A]">{item.distance}</strong>
                  </span>
                  <button type="button" onClick={() => handleRemoveProximity(idx)} className="text-slate-400 hover:text-red-600 shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              placeholder="Category (Optional, e.g. Proximity to Schools)"
              value={proximityCategoryInput}
              onChange={(e) => setProximityCategoryInput(e.target.value)}
              className="sm:col-span-4 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <input
              type="text"
              placeholder="Landmark (e.g. DLF Cybercity)"
              value={landmarkInput}
              onChange={(e) => setLandmarkInput(e.target.value)}
              className="sm:col-span-4 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <input
              type="text"
              placeholder="Distance (e.g. 7 km)"
              value={distanceInput}
              onChange={(e) => setDistanceInput(e.target.value)}
              className="sm:col-span-2 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <button
              type="button"
              onClick={handleAddProximity}
              className="sm:col-span-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              + Add
            </button>
          </div>
        </div>

        {/* Section 3D: Project FAQs */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">3D. Project FAQs</span>
            <span className="text-xs text-slate-500 font-medium">{(formData.faqs || []).length} FAQs</span>
          </div>

          {(formData.faqs || []).length > 0 && (
            <div className="space-y-2.5">
              {formData.faqs.map((faq, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-slate-900">Q{idx + 1}. {faq.question}</p>
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                  <button type="button" onClick={() => handleRemoveFaq(idx)} className="text-slate-400 hover:text-red-600 shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <input
              type="text"
              placeholder="FAQ Question (e.g. Is the project RERA approved?)"
              value={faqQuestionInput}
              onChange={(e) => setFaqQuestionInput(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <div className="flex flex-col sm:flex-row gap-2">
              <textarea
                rows={2}
                placeholder="FAQ Answer..."
                value={faqAnswerInput}
                onChange={(e) => setFaqAnswerInput(e.target.value)}
                className="flex-1 text-xs px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
              <button
                type="button"
                onClick={handleAddFaq}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap self-end"
              >
                + Add FAQ
              </button>
            </div>
          </div>
        </div>

        {/* Section 3E: Custom Sections (Extra Paragraphs / Content Blocks) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">3E. Custom Sections (Extra Paragraphs)</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Add or edit custom heading + paragraph blocks (e.g. Payment Plan, Specifications, Legal Notes)</p>
            </div>
            <span className="text-xs text-slate-500 font-medium">{(formData.customSections || []).length} sections</span>
          </div>

          {(formData.customSections || []).length > 0 && (
            <div className="space-y-3">
              {formData.customSections.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={sec.title}
                      onChange={(e) => handleUpdateCustomSection(idx, 'title', e.target.value)}
                      placeholder="Section Heading"
                      className="flex-1 text-xs font-bold text-slate-900 px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#A88548]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomSection(idx)}
                      className="text-slate-400 hover:text-red-600 p-1"
                      title="Remove section"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={sec.content}
                    onChange={(e) => handleUpdateCustomSection(idx, 'content', e.target.value)}
                    placeholder="Section paragraph content..."
                    className="w-full text-xs text-slate-700 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#A88548]"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2 pt-1">
            <input
              type="text"
              placeholder="New Section Title (e.g. Payment Schedule / Construction Specifications)"
              value={customSectionTitle}
              onChange={(e) => setCustomSectionTitle(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
            />
            <div className="flex flex-col sm:flex-row gap-2">
              <textarea
                rows={3}
                placeholder="Write section paragraph..."
                value={customSectionContent}
                onChange={(e) => setCustomSectionContent(e.target.value)}
                className="flex-1 text-xs px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
              <button
                type="button"
                onClick={handleAddCustomSection}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap self-end"
              >
                + Add Section
              </button>
            </div>
          </div>
        </div>

        {/* Section 4: Property Gallery Images */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">4. Gallery & Media Assets *</span>
              <p className="text-[11px] text-slate-500 mt-0.5">High-res photos auto-compressed into lightweight WebP (&lt; 250 KB)</p>
            </div>
            <span className="text-xs text-slate-500 font-medium">{formData.images.length} photos</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {formData.images.map((imgUrl, idx) => (
              <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-video shadow-xs">
                <img src={imgUrl} alt={`Uploaded ${idx}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove photo"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                {idx === 0 && (
                  <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[9px] px-1.5 py-0.5 rounded font-medium">
                    Cover
                  </span>
                )}
                {imgUrl.includes('webp') && (
                  <span className="absolute bottom-1.5 right-1.5 bg-emerald-600/90 text-white text-[8px] px-1 py-0.2 rounded font-bold uppercase tracking-wider backdrop-blur-xs">
                    WebP
                  </span>
                )}
              </div>
            ))}

            <label className="border-2 border-dashed border-slate-300 hover:border-[#A88548] rounded-xl flex flex-col items-center justify-center cursor-pointer p-4 aspect-video transition-colors bg-slate-50/50 hover:bg-amber-50/20 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                disabled={imageUploading}
                className="hidden"
              />
              {imageUploading ? (
                <div className="flex flex-col items-center gap-1 px-1">
                  <Loader2 className="w-5 h-5 text-[#A88548] animate-spin" />
                  <span className="text-[10px] font-semibold text-[#A88548] leading-tight">
                    {uploadStatus || 'Converting to WebP...'}
                  </span>
                </div>
              ) : (
                <>
                  <UploadCloud className="w-5 h-5 text-slate-400 mb-1" />
                  <span className="text-[11px] font-semibold text-slate-700">+ Upload Photos</span>
                  <span className="text-[9px] text-[#A88548] font-medium mt-0.5">Auto-WebP Lite</span>
                </>
              )}
            </label>
          </div>

          {/* Direct Image URL Input (No Cloud Storage billing required) */}
          <div className="pt-3 border-t border-slate-100">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
              Or paste direct Image URL (CDN / Web link)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                placeholder="https://images.unsplash.com/... or any hosted image link"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddImageUrl();
                  }
                }}
                className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A88548]/30 focus:border-[#A88548]"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors shadow-2xs whitespace-nowrap"
              >
                + Add Image URL
              </button>
            </div>
          </div>
        </div>

        {/* Section 5: Visibility & Publishing Status */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A88548]">5. Publishing & Website Visibility</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 hover:bg-slate-50/50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#A88548] focus:ring-[#A88548]"
              />
              <div>
                <span className="text-xs font-bold text-slate-900 block">Publish Listing Live on Website</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  When enabled, prospective clients can browse this property on the website catalog and send inquiries.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 hover:bg-slate-50/50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#A88548] focus:ring-[#A88548]"
              />
              <div>
                <span className="text-xs font-bold text-slate-900 block">Feature on Home Page Showcase</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Promotes this listing into the top curated luxury cards on the homepage.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            to="/properties"
            className="px-5 py-2.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting || imageUploading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-gold-metallic text-white shadow-sm transition-all disabled:opacity-50 active:scale-95"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isEditing ? 'Save Changes' : 'Create Listing'}</span>
          </button>
        </div>

      </form>
    </div>
  );
}
