import { useState, useRef } from 'react';
import { X, User, Phone, MapPin, Camera, Trash2, Check } from 'lucide-react';
import { useData } from '../context/DataContext';

const PersonModalForm = ({ onClose, personToEdit }) => {
  const { addPerson, updatePerson } = useData();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(() => personToEdit?.name || '');
  const [phone, setPhone] = useState(() => personToEdit?.phone || '');
  const [address, setAddress] = useState(() => personToEdit?.address || '');
  const [profileImage, setProfileImage] = useState(() => personToEdit?.profileImage?.url || '');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, image: 'Image size should be less than 2MB' }));
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        setErrors((prev) => ({ ...prev, image: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Customer name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      if (personToEdit) {
        await updatePerson(personToEdit._id, {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          profileImage,
        });
      } else {
        await addPerson({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          profileImage,
        });
      }
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full max-w-lg bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl shadow-xl overflow-hidden z-10">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] dark:border-[#334155]">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {personToEdit ? 'Edit Customer' : 'Add New Customer'}
          </h3>
          <p className="text-xs text-[#94A3B8]">
            {personToEdit ? 'Update contact details' : 'Add contact to your ledger'}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Profile Avatar Upload */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-[#F1F5F9] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Customer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-6 h-6 text-[#94A3B8]" />
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 p-1.5 rounded-full bg-[#0EA5E9] dark:bg-[#38BDF8] text-white dark:text-[#0F172A] shadow-xs"
              title="Upload photo"
            >
              <Camera className="w-3 h-3" />
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          {profileImage && (
            <button
              type="button"
              onClick={() => setProfileImage('')}
              className="text-xs text-[#E11D48] dark:text-[#FB7185] flex items-center gap-1 font-medium"
            >
              <Trash2 className="w-3 h-3" />
              Remove Photo
            </button>
          )}
          {errors.image && (
            <span className="text-xs text-red-500">{errors.image}</span>
          )}
        </div>

        {/* Name Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Customer Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Patel"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
              }}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
            />
          </div>
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Phone Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <input
              type="tel"
              placeholder="+91 98250 12345"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
            />
          </div>
        </div>

        {/* Address Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Address / City
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Shop 4, Market Road"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E2E8F0] dark:border-[#334155]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <Check className="w-4 h-4" />
            <span>{personToEdit ? 'Save Changes' : 'Create Customer'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export const PersonModal = ({ isOpen, onClose, personToEdit = null }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      />
      <PersonModalForm
        key={personToEdit?._id || 'new'}
        onClose={onClose}
        personToEdit={personToEdit}
      />
    </div>
  );
};

export default PersonModal;
