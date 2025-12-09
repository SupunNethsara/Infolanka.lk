
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/components/ui/use-toast';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import ImageDropzone from '@/components/ImageDropzone';
import MultiSelect from '@/components/MultiSelect';
import {
  Trash2, PlusCircle, Edit, Search, Loader2, MapPin, Building,
  Flag, FileText, Image as ImageIcon, Users, List, Grid, User, MessageSquare, Settings, LogOut,
  Tag, Link as LinkIcon, Star, ChevronDown, Eye, EyeOff, Bus, Train, Ticket, Clock
} from 'lucide-react';

const TABS = {
  destinations: { label: 'Destinations', icon: MapPin },
  districts: { label: 'Districts', icon: Flag },
  cities: { label: 'Cities', icon: Building },
  services: { label: 'Services', icon: Users },
  service_categories: { label: 'Service Categories', icon: Grid },
  service_subcategories: { label: 'Service Subcategories', icon: List },
  bus_schedules: { label: 'Bus Schedules', icon: Bus },
  bus_types: { label: 'Bus Types', icon: Ticket },
  train_schedules: { label: 'Train Schedules', icon: Train },
  train_types: { label: 'Train Types', icon: Ticket },
  blog_posts: { label: 'Blog Posts', icon: FileText },
  blog_categories: { label: 'Blog Categories', icon: Tag },
  banners: { label: 'Banners', icon: ImageIcon },
  translations: { label: 'Translations', icon: User },
  contact_submissions: { label: 'Contact Submissions', icon: MessageSquare },
  site_settings: { label: 'Site Settings', icon: Settings },
};

// Re-usable debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
};

const AdminPanel = () => {
  const {
    allDestinations, districts, cities, services, service_categories,
    service_subcategories, blog_posts, blog_categories, banners,
    translations, contact_submissions, site_settings, bus_schedules, train_schedules, 
    bus_types, train_types, loading, refetch,
  } = useSupabaseData();
  const { language } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState('destinations');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab && TABS[tab]) {
      setActiveTab(tab);
    }
  }, [location.search]);

  useEffect(() => {
    if (activeTab === 'site_settings') {
      setFormValues(site_settings || {});
      setThumbnailFile(null);
    }
  }, [activeTab, site_settings]);

  const dataMap = {
    destinations: allDestinations, 
    districts, cities, services, service_categories,
    service_subcategories, blog_posts, blog_categories, banners,
    translations, contact_submissions, bus_schedules, train_schedules,
    bus_types, train_types
  };
  
  const currentData = activeTab === 'site_settings' ? [] : dataMap[activeTab] || [];

  const filteredData = useMemo(() => {
    if (!debouncedSearchTerm) return currentData;
    return currentData.filter(item => {
      if (item.name && typeof item.name === 'object' && item.name !== null) {
        return Object.values(item.name).some(val => val && val.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
      }
      if (item.name && typeof item.name === 'string') {
        return item.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      }
      if (item.title && typeof item.title === 'object' && item.title !== null) {
        return Object.values(item.title).some(val => val && val.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
      }
      if (item.key && typeof item.key === 'string') {
        return item.key.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      }
      if (item.route_number && typeof item.route_number === 'string') {
        return item.route_number.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      }
      if (item.train_name && typeof item.train_name === 'string') {
        return item.train_name.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      }
      return false;
    });
  }, [currentData, debouncedSearchTerm]);


  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredData, currentPage, rowsPerPage]);
  
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  
  const handleRowsPerPageChange = (value) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };
  
  const getPaginationItems = () => {
    const items = [];
    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(i); }} isActive={currentPage === i}>
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    if (startPage > 1) {
      items.unshift(<PaginationEllipsis key="start-ellipsis" />);
    }
    if (endPage < totalPages) {
      items.push(<PaginationEllipsis key="end-ellipsis" />);
    }

    return items;
  };

  const formatTimeForInput = (timeStr) => {
    if (!timeStr) return '';
    // PostgreSQL time might be HH:mm:ss, input type="time" prefers HH:mm
    return timeStr.substring(0, 5);
  };

  const handleAddNew = () => {
    setCurrentItem(null);
    const initialFormValues = {
        name: { en: '', si: '', ta: '' },
        description: { en: '', si: '', ta: '' },
        district_id: null,
        city_id: null,
        district_ids: [],
        city_ids: [],
        nearby_destination_ids: [],
        image: null,
        gallery: [],
        is_featured: false,
        is_visible: true, 
    };
    if (activeTab === 'services') {
        initialFormValues.category_id = null;
        initialFormValues.subcategory_id = null;
        initialFormValues.is_all_districts = false;
        initialFormValues.district_ids = [];
        initialFormValues.city_ids = [];
        initialFormValues.phone = '';
        initialFormValues.whatsapp = '';
        initialFormValues.social_media = { facebook: '', instagram: '', tiktok: '', youtube: '' };
        initialFormValues.image = null;
        initialFormValues.price_enabled = false;
        initialFormValues.price_amount = '';
        initialFormValues.price_currency = 'LKR';
        initialFormValues.is_featured = false;
    }
     if (activeTab === 'blog_posts') {
        initialFormValues.title = { en: '', si: '', ta: '' };
        initialFormValues.content = { en: '', si: '', ta: '' };
        initialFormValues.author = { en: '', si: '', ta: '' };
        initialFormValues.date = new Date().toISOString().split('T')[0];
    }
    if (activeTab === 'banners') {
        initialFormValues.title = { en: '', si: '', ta: '' };
        initialFormValues.link = '';
        initialFormValues.page_target = '';
    }
    if (activeTab === 'blog_categories') {
        initialFormValues.image_url = null;
        initialFormValues.description = { en: '', si: '', ta: '' };
    }
    if (activeTab === 'bus_schedules') {
        initialFormValues.route_number = '';
        initialFormValues.origin_id = null;
        initialFormValues.destination_id = null;
        initialFormValues.departure_time = '';
        initialFormValues.arrival_time = '';
        initialFormValues.bus_type_id = null;
        initialFormValues.price = '';
        initialFormValues.availability = 'Daily';
    }
    if (activeTab === 'train_schedules') {
        initialFormValues.train_name = '';
        initialFormValues.origin_id = null;
        initialFormValues.destination_id = null;
        initialFormValues.departure_time = '';
        initialFormValues.arrival_time = '';
        initialFormValues.train_type_id = null;
        initialFormValues.price_1st_class = '';
        initialFormValues.price_2nd_class = '';
        initialFormValues.price_3rd_class = '';
        initialFormValues.availability = 'Daily';
        initialFormValues.stops = [];
    }
    if (activeTab === 'bus_types' || activeTab === 'train_types') {
        initialFormValues.name = { en: '', si: '', ta: '' };
    }

    setFormValues(initialFormValues);
    setThumbnailFile(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item) => {
    setCurrentItem(item);
    const itemValues = JSON.parse(JSON.stringify(item));

    if (!itemValues.gallery) {
        itemValues.gallery = [];
    }
    // Initialize array fields if they are null
    if (!itemValues.district_ids) itemValues.district_ids = [];
    if (!itemValues.city_ids) itemValues.city_ids = [];
    if (!itemValues.nearby_destination_ids) itemValues.nearby_destination_ids = [];
    if (!itemValues.stops) itemValues.stops = [];

    // Ensure social_media has tiktok key for services
    if (activeTab === 'services' && !itemValues.social_media?.tiktok) {
      itemValues.social_media = { ...itemValues.social_media, tiktok: '' };
    }
    
    // Ensure is_visible is set for destinations
    if (activeTab === 'destinations' && itemValues.is_visible === undefined) {
        itemValues.is_visible = true;
    }

    // Fix time formats for editing
    if (activeTab === 'bus_schedules' || activeTab === 'train_schedules') {
        if (itemValues.departure_time) itemValues.departure_time = formatTimeForInput(itemValues.departure_time);
        if (itemValues.arrival_time) itemValues.arrival_time = formatTimeForInput(itemValues.arrival_time);
        
        if (itemValues.stops) {
            itemValues.stops = itemValues.stops.map(s => ({
                ...s,
                arrival_time: formatTimeForInput(s.arrival_time),
                departure_time: formatTimeForInput(s.departure_time)
            }));
        }
    }

    const fieldsToEnsure = ['name', 'description', 'title', 'content', 'author'];
    fieldsToEnsure.forEach(field => {
        if(itemValues[field] && typeof itemValues[field] === 'object' && itemValues[field] !== null) {
            itemValues[field] = {
                en: itemValues[field].en || '',
                si: itemValues[field].si || '',
                ta: itemValues[field].ta || '',
            };
        } else if (fieldsToEnsure.includes(field)) {
            itemValues[field] = { en: '', si: '', ta: '' };
        }
    });

    setFormValues(itemValues);
    setThumbnailFile(null);
    setIsFormOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    setIsSubmitting(true);
    const { error } = await supabase.from(activeTab).delete().match({ id: itemToDelete.id });
    if (error) {
      toast({ title: 'Error deleting item', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Item deleted successfully.' });
      refetch();
    }
    setIsDeleteDialogOpen(false);
    setItemToDelete(null);
    setIsSubmitting(false);
  };

  const handleFileDrop = useCallback((files, type) => {
    const file = files[0];
    if (activeTab === 'site_settings' || type === 'thumbnail') {
        setThumbnailFile(file);
    } else if (type === 'gallery') {
        const newGalleryItems = files.map(file => ({
            file,
            image_url: URL.createObjectURL(file),
            link: ''
        }));
        setFormValues(prev => {
            const existingGallery = prev.gallery || [];
            return {
                ...prev,
                gallery: [...existingGallery, ...newGalleryItems],
            };
        });
    }
  }, [activeTab]);

  const uploadFile = async (file) => {
    if (!file) return null;
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage.from('images').upload(fileName, file);
    if (error) {
      throw error;
    }
    const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(fileName);
    return publicUrl;
  };
  
 const handleGalleryLinkChange = (index, newLink) => {
    setFormValues(prev => {
        const newGallery = [...prev.gallery];
        newGallery[index].link = newLink;
        return { ...prev, gallery: newGallery };
    });
};

const removeGalleryImage = (index) => {
    setFormValues(prev => {
        const newGallery = prev.gallery.filter((_, i) => i !== index);
        return { ...prev, gallery: newGallery };
    });
};

// Train stops helper functions
const addTrainStop = () => {
    setFormValues(prev => ({
        ...prev,
        stops: [...(prev.stops || []), { station_id: null, arrival_time: '', departure_time: '' }]
    }));
};

const removeTrainStop = (index) => {
    setFormValues(prev => ({
        ...prev,
        stops: prev.stops.filter((_, i) => i !== index)
    }));
};

const updateTrainStop = (index, field, value) => {
    setFormValues(prev => {
        const newStops = [...prev.stops];
        newStops[index] = { ...newStops[index], [field]: value };
        return { ...prev, stops: newStops };
    });
};

const getRelevantFields = (tab, values) => {
    const fields = {
      destinations: ['name', 'description', 'district_id', 'city_id', 'nearby_destination_ids', 'image', 'gallery', 'is_featured', 'is_visible'],
      districts: ['name'],
      cities: ['name', 'district_id'],
      service_categories: ['name'],
      service_subcategories: ['name', 'category_id'],
      blog_posts: ['title', 'content', 'author', 'date', 'image'],
      blog_categories: ['name', 'description', 'image_url'],
      banners: ['title', 'link', 'page_target', 'image_url'],
      translations: ['key', 'en', 'si', 'ta'],
      services: ['name', 'description', 'category_id', 'subcategory_id', 'district_id', 'district_ids', 'is_all_districts', 'city_ids', 'phone', 'whatsapp', 'social_media', 'image', 'price_enabled', 'price_amount', 'price_currency', 'is_featured'],
      bus_schedules: ['route_number', 'origin_id', 'destination_id', 'departure_time', 'arrival_time', 'bus_type_id', 'price', 'availability'],
      train_schedules: ['train_name', 'origin_id', 'destination_id', 'departure_time', 'arrival_time', 'train_type_id', 'price_1st_class', 'price_2nd_class', 'price_3rd_class', 'availability', 'stops'],
      bus_types: ['name'],
      train_types: ['name']
    };

    const relevantFields = fields[tab];
    if (!relevantFields) return values;

    const data = {};
    for (const field of relevantFields) {
      if (values[field] !== undefined) {
        if(field === 'price_amount' && (values[field] === '' || values[field] === null)) {
            data[field] = null;
        } else {
            data[field] = values[field];
        }
      }
    }
    
    return data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        if (activeTab === 'site_settings') {
            let submissionData = {};
            if (thumbnailFile) {
                const logoUrl = await uploadFile(thumbnailFile);
                submissionData.logo_url = logoUrl;
            }

            if (Object.keys(submissionData).length > 0) {
                const { error } = await supabase
                    .from('site_settings')
                    .update(submissionData)
                    .eq('id', site_settings.id);

                if (error) throw error;
            }

            toast({ title: 'Success', description: `Settings updated successfully.` });
            refetch();

        } else {
            let submissionData = getRelevantFields(activeTab, formValues);
            
            if (thumbnailFile) {
                const thumbnailUrl = await uploadFile(thumbnailFile);
                if (activeTab === 'blog_categories' || activeTab === 'banners') {
                  submissionData.image_url = thumbnailUrl;
                } else {
                  submissionData.image = thumbnailUrl;
                }
            }
            
            if (activeTab === 'destinations' && formValues.gallery) {
              const newGalleryUploads = formValues.gallery.filter(item => item.file);
              const existingGallery = formValues.gallery.filter(item => !item.file);

              const uploadedGalleryUrls = await Promise.all(
                  newGalleryUploads.map(async (item) => {
                      const url = await uploadFile(item.file);
                      return { image_url: url, link: item.link };
                  })
              );
              
              submissionData.gallery = [...existingGallery, ...uploadedGalleryUrls];
            }


            let result;
            if (currentItem) {
                result = await supabase.from(activeTab).update(submissionData).match({ id: currentItem.id });
            } else {
                result = await supabase.from(activeTab).insert([submissionData]);
            }

            const { error } = result;

            if (error) {
                console.error('Submission error:', error);
                throw error;
            }
            
            toast({ title: 'Success', description: `Item ${currentItem ? 'updated' : 'added'} successfully.` });
            refetch();
            setIsFormOpen(false);
            setCurrentItem(null);
        }

    } catch (error) {
        console.error('Caught submission error:', error);
        toast({ title: 'An unexpected error occurred', description: error.message, variant: 'destructive' });
    } finally {
        setIsSubmitting(false);
    }
};
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [field, lang] = name.split('.');
      setFormValues(prev => ({
        ...prev,
        [field]: { ...prev[field], [lang]: value }
      }));
    } else if (type === 'checkbox') {
        setFormValues(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormValues(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSelectChange = (name, value) => {
    if (name === 'is_all_districts') {
      setFormValues(prev => ({ ...prev, [name]: value }));
    } else if (['is_featured', 'price_enabled', 'is_visible'].includes(name)) {
      setFormValues(prev => ({ ...prev, [name]: value }));
    } else {
      const numericValue = value === null || value === '' ? null : Number(value);
      setFormValues(prev => ({ ...prev, [name]: name === 'price_currency' ? value : numericValue }));
    }
  };

  const handleMultiSelectChange = (name, newValues) => {
      setFormValues(prev => ({ ...prev, [name]: newValues }));
  };

  const handleQuillChange = (name, value) => {
     if (name.includes('.')) {
      const [field, lang] = name.split('.');
      setFormValues(prev => ({
        ...prev,
        [field]: { ...prev[field], [lang]: value }
      }));
    }
  };

  const quillModules = {
    toolbar: [
      [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
      [{size: []}],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image', 'video'],
      ['clean']
    ],
  };

  // Prepare options for MultiSelect
  const districtOptions = useMemo(() => districts.map(d => ({ value: d.id, label: d.name?.en || 'Unknown' })), [districts]);
  const cityOptions = useMemo(() => cities.map(c => ({ value: c.id, label: c.name?.en || 'Unknown' })), [cities]);
  const destinationOptions = useMemo(() => {
      // Allow all destinations (including hidden) to be selectable as nearby, just in case
      return allDestinations.filter(d => d.id !== formValues.id).map(d => ({ value: d.id, label: d.name?.en || 'Unknown' }));
  }, [allDestinations, formValues.id]);

  const renderField = (fieldName, label) => (
    <div key={fieldName}>
      <Label htmlFor={`${fieldName}.en`}>{label}</Label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
        <Input name={`${fieldName}.en`} value={formValues[fieldName]?.en || ''} onChange={handleInputChange} placeholder="English" />
        <Input name={`${fieldName}.si`} value={formValues[fieldName]?.si || ''} onChange={handleInputChange} placeholder="Sinhala" className="sinhala-text" />
        <Input name={`${fieldName}.ta`} value={formValues[fieldName]?.ta || ''} onChange={handleInputChange} placeholder="Tamil" className="tamil-text" />
      </div>
    </div>
  );
  
  const renderQuillField = (fieldName, label) => (
    <div key={fieldName} className="col-span-1 md:col-span-3">
        <Label>{label}</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <div>
                <Label className="font-normal text-sm text-gray-500">English</Label>
                <ReactQuill theme="snow" value={formValues[fieldName]?.en || ''} onChange={(val) => handleQuillChange(`${fieldName}.en`, val)} modules={quillModules} />
            </div>
            <div>
                <Label className="font-normal text-sm text-gray-500">Sinhala</Label>
                <ReactQuill theme="snow" value={formValues[fieldName]?.si || ''} onChange={(val) => handleQuillChange(`${fieldName}.si`, val)} modules={quillModules} className="sinhala-text" />
            </div>
            <div>
                <Label className="font-normal text-sm text-gray-500">Tamil</Label>
                <ReactQuill theme="snow" value={formValues[fieldName]?.ta || ''} onChange={(val) => handleQuillChange(`${fieldName}.ta`, val)} modules={quillModules} className="tamil-text" />
            </div>
        </div>
    </div>
);


  const renderFormFields = () => {
    switch (activeTab) {
      case 'destinations':
        return (
          <>
            {renderField('name', 'Name')}
            {renderQuillField('description', 'Description')}
            
            {/* Primary Location (Single) */}
            <div className="col-span-1 md:col-span-3 border-t pt-2 mt-2">
                <Label className="font-bold text-base">Primary Location (For Display)</Label>
            </div>
            <div>
              <Label htmlFor="district_id">Primary District</Label>
              <Select onValueChange={(value) => handleSelectChange('district_id', value)} value={formValues.district_id ? String(formValues.district_id) : ''}>
                <SelectTrigger><SelectValue placeholder="Select District" /></SelectTrigger>
                <SelectContent>
                  {districts.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name.en}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="city_id">Primary City</Label>
              <Select onValueChange={(value) => handleSelectChange('city_id', value)} value={formValues.city_id ? String(formValues.city_id) : ''} disabled={!formValues.district_id}>
                <SelectTrigger><SelectValue placeholder="Select City" /></SelectTrigger>
                <SelectContent>
                  {cities.filter(c => c.district_id === formValues.district_id).map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Visibility Settings */}
             <div className="col-span-1 md:col-span-3 border-t pt-2 mt-2">
                <Label className="font-bold text-base flex items-center gap-2 mb-2"><Eye className="w-4 h-4"/> Visibility Settings</Label>
                <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="is_visible" name="is_visible" checked={formValues.is_visible} onCheckedChange={(checked) => handleSelectChange('is_visible', checked)} />
                        <label htmlFor="is_visible" className="text-sm font-medium leading-none flex items-center gap-2">Visible (Show on website)</label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="is_featured" name="is_featured" checked={formValues.is_featured} onCheckedChange={(checked) => handleSelectChange('is_featured', checked)} />
                        <label htmlFor="is_featured" className="text-sm font-medium leading-none flex items-center gap-2">Mark as Featured</label>
                    </div>
                </div>
            </div>
            
            <div className="col-span-1 md:col-span-3 border-t pt-2 mt-2">
               <Label>Nearby Destinations</Label>
               <div className="mt-1">
                 <MultiSelect
                    options={destinationOptions}
                    selected={formValues.nearby_destination_ids || []}
                    onChange={(vals) => handleMultiSelectChange('nearby_destination_ids', vals)}
                    placeholder="Select nearby destinations..."
                    searchPlaceholder="Search destinations..."
                 />
              </div>
            </div>

            <div className="col-span-1 md:col-span-3 border-t pt-4">
              <Label>Main Image</Label>
              <ImageDropzone onDrop={(files) => handleFileDrop(files, 'thumbnail')} />
              {(thumbnailFile || formValues.image) && (
                <div className="mt-2">
                  <img src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.image} alt="Main image preview" className="h-24 w-auto rounded-md" />
                </div>
              )}
            </div>
            <div className="col-span-1 md:col-span-3">
                <Label>Image Gallery</Label>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                    {(formValues.gallery || []).map((image, index) => (
                        <div key={index} className="border p-2 rounded-md">
                            <img 
                                src={image.file ? URL.createObjectURL(image.file) : image.image_url} 
                                alt={`Gallery preview ${index}`} 
                                className="h-32 w-full object-cover rounded-md mb-2" 
                            />
                            <div className="relative">
                               <Input
                                  type="text"
                                  placeholder="Image Link"
                                  value={image.link || ''}
                                  onChange={(e) => handleGalleryLinkChange(index, e.target.value)}
                                  className="pl-8"
                                />
                                <LinkIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            </div>
                            <Button variant="destructive" size="sm" onClick={() => removeGalleryImage(index)} className="mt-2 w-full">
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
                <div className="mt-4">
                  <ImageDropzone onDrop={(files) => handleFileDrop(files, 'gallery')} isMulti={true} />
                </div>
            </div>
          </>
        );
      case 'districts':
      case 'cities':
      case 'service_categories':
      case 'service_subcategories':
      case 'bus_types':
      case 'train_types':
          return (
            <>
              {renderField('name', 'Name')}
              {activeTab === 'cities' && (
                 <div>
                    <Label>District</Label>
                    <Select onValueChange={(value) => handleSelectChange('district_id', value)} value={formValues.district_id ? String(formValues.district_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select District" /></SelectTrigger>
                        <SelectContent>{districts.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                 </div>
              )}
               {activeTab === 'service_subcategories' && (
                 <div>
                    <Label>Service Category</Label>
                    <Select onValueChange={(value) => handleSelectChange('category_id', value)} value={formValues.category_id ? String(formValues.category_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                        <SelectContent>{service_categories.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                 </div>
              )}
            </>
          );
      case 'blog_categories':
          return (
            <>
              {renderField('name', 'Name')}
              {renderQuillField('description', 'Description')}
              <div className="col-span-1 md:col-span-3">
                <Label>Category Image</Label>
                <ImageDropzone onDrop={(files) => handleFileDrop(files, 'thumbnail')} />
                {(thumbnailFile || formValues.image_url) && (
                  <div className="mt-2">
                    <img src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.image_url} alt="Category preview" className="h-24 w-auto rounded-md" />
                  </div>
                )}
              </div>
            </>
          );
    case 'services':
        return(
            <>
                {renderField('name', 'Name')}
                {renderQuillField('description', 'Description')}
                <div>
                    <Label>Category</Label>
                    <Select onValueChange={(value) => handleSelectChange('category_id', value)} value={formValues.category_id ? String(formValues.category_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                        <SelectContent>{service_categories.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label>Subcategory</Label>
                    <Select onValueChange={(value) => handleSelectChange('subcategory_id', value)} value={formValues.subcategory_id ? String(formValues.subcategory_id) : ''} disabled={!formValues.category_id}>
                        <SelectTrigger><SelectValue placeholder="Select Subcategory" /></SelectTrigger>
                        <SelectContent>{service_subcategories.filter(sc => sc.category_id === formValues.category_id).map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                
                 {/* Primary Location */}
                <div className="col-span-1 md:col-span-3 border-t pt-2 mt-2">
                    <Label className="font-bold text-base">Primary Location</Label>
                </div>
                <div>
                    <Label>Primary District</Label>
                    <Select onValueChange={(value) => handleSelectChange('district_id', value)} value={formValues.district_id ? String(formValues.district_id) : ''} disabled={formValues.is_all_districts}>
                        <SelectTrigger><SelectValue placeholder="Select District" /></SelectTrigger>
                        <SelectContent>{districts.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                 <div className="flex items-center space-x-2 pt-6">
                     <Checkbox id="is_all_districts" name="is_all_districts" checked={formValues.is_all_districts} onCheckedChange={(checked) => handleSelectChange('is_all_districts', checked)} />
                     <label htmlFor="is_all_districts">All Districts</label>
                </div>
                
                {/* Visibility Settings - Conditionally Rendered */}
                 <div className="col-span-1 md:col-span-3 border-t pt-2 mt-2">
                    <Label className="font-bold text-base flex items-center gap-2 mb-2"><Eye className="w-4 h-4"/> Visibility Settings (Appear in Search)</Label>
                    <div className="flex items-center space-x-2 mb-4">
                        <Checkbox id="is_featured" name="is_featured" checked={formValues.is_featured} onCheckedChange={(checked) => handleSelectChange('is_featured', checked)} />
                        <label htmlFor="is_featured" className="text-sm font-medium leading-none flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> Mark as Featured</label>
                    </div>
                     <p className="text-xs text-gray-500 -mt-3 mb-3 ml-6">
                        By default, checking this will feature the service in its Primary Location. Use the dropdowns below to override and show ONLY in specific locations.
                    </p>
                </div>
                
                {formValues.is_featured && (
                     <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 dark:bg-slate-900/50 p-4 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                        <div>
                            <Label>Custom Districts (Override Primary)</Label>
                            <MultiSelect
                                options={districtOptions}
                                selected={formValues.district_ids || []}
                                onChange={(vals) => handleMultiSelectChange('district_ids', vals)}
                                placeholder="Select districts..."
                            />
                        </div>
                         <div>
                            <Label>Custom Cities (Override Primary)</Label>
                            <MultiSelect
                                options={cityOptions}
                                selected={formValues.city_ids || []}
                                onChange={(vals) => handleMultiSelectChange('city_ids', vals)}
                                placeholder="Select cities..."
                            />
                        </div>
                    </div>
                )}

                 <div className="col-span-1 md:col-span-3 border-t pt-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div><Label htmlFor="phone">Phone</Label><Input name="phone" value={formValues.phone || ''} onChange={handleInputChange} /></div>
                     <div><Label htmlFor="whatsapp">WhatsApp</Label><Input name="whatsapp" value={formValues.whatsapp || ''} onChange={handleInputChange} /></div>
                 </div>

                 <div className="col-span-1 md:col-span-3"><Label>Social Media</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
                        <Input name="social_media.facebook" value={formValues.social_media?.facebook || ''} onChange={handleInputChange} placeholder="Facebook URL" />
                        <Input name="social_media.instagram" value={formValues.social_media?.instagram || ''} onChange={handleInputChange} placeholder="Instagram URL" />
                        <Input name="social_media.tiktok" value={formValues.social_media?.tiktok || ''} onChange={handleInputChange} placeholder="TikTok URL" />
                    </div>
                </div>
                 <div className="col-span-1 md:col-span-3 border-t pt-4 mt-4 space-y-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="price_enabled" name="price_enabled" checked={formValues.price_enabled} onCheckedChange={(checked) => handleSelectChange('price_enabled', checked)} />
                        <label htmlFor="price_enabled" className="text-sm font-medium leading-none">Enable Pricing</label>
                    </div>
                    {formValues.price_enabled && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="price_amount">Price Amount</Label>
                                <Input type="number" name="price_amount" value={formValues.price_amount || ''} onChange={handleInputChange} placeholder="e.g., 1500.00" />
                            </div>
                            <div>
                                <Label htmlFor="price_currency">Currency</Label>
                                <Select onValueChange={(value) => setFormValues(p => ({...p, price_currency: value}))} value={formValues.price_currency || 'LKR'}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="LKR">LKR</SelectItem>
                                        <SelectItem value="USD">USD</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                </div>
                <div className="col-span-1 md:col-span-3">
                    <Label>Service Image</Label>
                    <ImageDropzone onDrop={(files) => handleFileDrop(files, 'thumbnail')} />
                    {(thumbnailFile || formValues.image) && (
                        <div className="mt-2">
                            <img src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.image} alt="Service preview" className="h-24 w-auto rounded-md" />
                        </div>
                    )}
                </div>
            </>
        );
    case 'blog_posts':
        return (
             <>
                {renderField('title', 'Title')}
                {renderQuillField('content', 'Content')}
                {renderField('author', 'Author')}
                <div><Label>Date</Label><Input type="date" name="date" value={formValues.date || ''} onChange={handleInputChange} /></div>
                 <div className="col-span-1 md:col-span-3">
                    <Label>Thumbnail Image</Label>
                    <ImageDropzone onDrop={(files) => handleFileDrop(files, 'thumbnail')} />
                    {(thumbnailFile || formValues.image) && (
                        <div className="mt-2"><img src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.image} alt="Thumbnail preview" className="h-24 w-auto rounded-md" /></div>
                    )}
                </div>
            </>
        );
    case 'banners':
        return (
            <>
                {renderField('title', 'Title')}
                <div><Label>Link</Label><Input name="link" value={formValues.link || ''} onChange={handleInputChange} /></div>
                <div><Label>Page Target</Label><Input name="page_target" value={formValues.page_target || ''} onChange={handleInputChange} placeholder="e.g., home, /services" /></div>
                 <div className="col-span-1 md:col-span-3">
                    <Label>Image</Label>
                    <ImageDropzone onDrop={(files) => handleFileDrop(files, 'thumbnail')} />
                    {(thumbnailFile || formValues.image_url) && (
                        <div className="mt-2"><img src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.image_url} alt="Image preview" className="h-24 w-auto rounded-md" /></div>
                    )}
                </div>
            </>
        );
     case 'translations':
        return (
             <>
                <div><Label>Key</Label><Input name="key" value={formValues.key || ''} onChange={handleInputChange} disabled={currentItem !== null} /></div>
                <div><Label>English</Label><Input name="en" value={formValues.en || ''} onChange={handleInputChange} /></div>
                <div><Label>Sinhala</Label><Input name="si" value={formValues.si || ''} onChange={handleInputChange} className="sinhala-text"/></div>
                <div><Label>Tamil</Label><Input name="ta" value={formValues.ta || ''} onChange={handleInputChange} className="tamil-text"/></div>
            </>
        );
    case 'bus_schedules':
        return (
            <>
                <div><Label>Route Number</Label><Input name="route_number" value={formValues.route_number || ''} onChange={handleInputChange} placeholder="e.g., 1, 138" /></div>
                <div>
                    <Label>Origin (City)</Label>
                    <Select onValueChange={(value) => handleSelectChange('origin_id', value)} value={formValues.origin_id ? String(formValues.origin_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Origin" /></SelectTrigger>
                        <SelectContent>{cities.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>Destination (City)</Label>
                    <Select onValueChange={(value) => handleSelectChange('destination_id', value)} value={formValues.destination_id ? String(formValues.destination_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Destination" /></SelectTrigger>
                        <SelectContent>{cities.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div><Label>Departure Time</Label><Input type="time" name="departure_time" value={formValues.departure_time || ''} onChange={handleInputChange} /></div>
                <div><Label>Arrival Time</Label><Input type="time" name="arrival_time" value={formValues.arrival_time || ''} onChange={handleInputChange} /></div>
                <div>
                    <Label>Bus Type</Label>
                    <Select onValueChange={(value) => handleSelectChange('bus_type_id', value)} value={formValues.bus_type_id ? String(formValues.bus_type_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Bus Type" /></SelectTrigger>
                        <SelectContent>{bus_types.map(t => <SelectItem key={t.id} value={String(t.id)}>{t.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div><Label>Price (LKR)</Label><Input type="number" name="price" value={formValues.price || ''} onChange={handleInputChange} /></div>
                <div><Label>Availability</Label><Input name="availability" value={formValues.availability || ''} onChange={handleInputChange} placeholder="e.g. Daily, Weekends" /></div>
            </>
        );
    case 'train_schedules':
        return (
             <>
                <div><Label>Train Name</Label><Input name="train_name" value={formValues.train_name || ''} onChange={handleInputChange} placeholder="e.g., Udarata Menike" /></div>
                <div>
                    <Label>Origin (City)</Label>
                    <Select onValueChange={(value) => handleSelectChange('origin_id', value)} value={formValues.origin_id ? String(formValues.origin_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Origin" /></SelectTrigger>
                        <SelectContent>{cities.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>Destination (City)</Label>
                    <Select onValueChange={(value) => handleSelectChange('destination_id', value)} value={formValues.destination_id ? String(formValues.destination_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Destination" /></SelectTrigger>
                        <SelectContent>{cities.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div><Label>Departure Time</Label><Input type="time" name="departure_time" value={formValues.departure_time || ''} onChange={handleInputChange} /></div>
                <div><Label>Arrival Time</Label><Input type="time" name="arrival_time" value={formValues.arrival_time || ''} onChange={handleInputChange} /></div>
                <div>
                    <Label>Train Type</Label>
                    <Select onValueChange={(value) => handleSelectChange('train_type_id', value)} value={formValues.train_type_id ? String(formValues.train_type_id) : ''}>
                        <SelectTrigger><SelectValue placeholder="Select Train Type" /></SelectTrigger>
                        <SelectContent>{train_types.map(t => <SelectItem key={t.id} value={String(t.id)}>{t.name.en}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div><Label>Price 1st Class</Label><Input type="number" name="price_1st_class" value={formValues.price_1st_class || ''} onChange={handleInputChange} /></div>
                <div><Label>Price 2nd Class</Label><Input type="number" name="price_2nd_class" value={formValues.price_2nd_class || ''} onChange={handleInputChange} /></div>
                <div><Label>Price 3rd Class</Label><Input type="number" name="price_3rd_class" value={formValues.price_3rd_class || ''} onChange={handleInputChange} /></div>
                <div><Label>Availability</Label><Input name="availability" value={formValues.availability || ''} onChange={handleInputChange} placeholder="e.g. Daily, Weekends" /></div>
                
                <div className="col-span-1 md:col-span-3 border-t pt-4 mt-4">
                    <Label className="text-lg font-semibold flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5"/> Train Stops (Intermediate Stations)
                    </Label>
                    {(!formValues.stops || formValues.stops.length === 0) && (
                        <p className="text-sm text-gray-500 italic mb-2">No stops added yet.</p>
                    )}
                    <div className="space-y-3">
                        {(formValues.stops || []).map((stop, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end bg-gray-50 dark:bg-slate-900/50 p-3 rounded-lg border border-gray-200 dark:border-slate-700">
                                <div className="md:col-span-1">
                                    <Label className="text-xs">Station</Label>
                                    <Select onValueChange={(value) => updateTrainStop(index, 'station_id', Number(value))} value={stop.station_id ? String(stop.station_id) : ''}>
                                        <SelectTrigger className="h-8"><SelectValue placeholder="Select Station" /></SelectTrigger>
                                        <SelectContent>{cities.map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name.en}</SelectItem>)}</SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label className="text-xs">Arrival</Label>
                                    <Input type="time" value={stop.arrival_time || ''} onChange={(e) => updateTrainStop(index, 'arrival_time', e.target.value)} className="h-8" />
                                </div>
                                <div>
                                    <Label className="text-xs">Departure</Label>
                                    <Input type="time" value={stop.departure_time || ''} onChange={(e) => updateTrainStop(index, 'departure_time', e.target.value)} className="h-8" />
                                </div>
                                <div>
                                    <Button variant="destructive" size="sm" type="button" onClick={() => removeTrainStop(index)} className="w-full h-8"><Trash2 className="h-3 w-3 mr-1"/> Remove</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button type="button" size="sm" variant="outline" onClick={addTrainStop} className="mt-3">
                        <PlusCircle className="w-3 h-3 mr-2" /> Add Stop
                    </Button>
                </div>
            </>
        );
      default:
        return <p>Select a category to manage.</p>;
    }
  };
  
    const renderTable = () => {
        if (loading && activeTab !== 'site_settings') {
            return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
        }

        if (activeTab === 'site_settings') {
          return (
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                      <Label>Site Logo</Label>
                      <div className="mt-2">
                          <ImageDropzone onDrop={(files) => handleFileDrop(files, 'logo')} />
                      </div>
                      <p className="text-sm text-gray-500 mt-1">Upload a new logo to replace the current one.</p>
                      {(thumbnailFile || formValues.logo_url) && (
                          <div className="mt-4 p-4 border rounded-lg inline-block">
                              <p className="text-sm font-medium mb-2">Current/New Logo:</p>
                              <img 
                                src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : formValues.logo_url} 
                                alt="Logo preview" 
                                className="h-16 w-auto rounded-md bg-gray-100 dark:bg-slate-700 p-1" 
                              />
                          </div>
                      )}
                  </div>
                  <div className="flex justify-end">
                      <Button type="submit" disabled={isSubmitting}>
                          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Save Settings
                      </Button>
                  </div>
              </form>
            </div>
          )
        }

        if (paginatedData.length === 0) {
            return <p className="text-center text-gray-500 py-8">No items found.</p>;
        }
        
        const headers = Object.keys(paginatedData[0] || {}).filter(h => !h.endsWith('_at') && h!=='id' && typeof paginatedData[0][h] !== 'object' && !Array.isArray(paginatedData[0][h]));
        if(['destinations', 'districts', 'cities', 'services', 'service_categories', 'service_subcategories', 'blog_posts', 'blog_categories', 'banners', 'bus_types', 'train_types'].includes(activeTab)){
            headers.unshift('name');
        }
        if(activeTab === 'blog_posts') headers.unshift('title');
        if(activeTab === 'translations') headers.unshift('key');
        if(activeTab === 'bus_schedules') headers.unshift('route_number');
        if(activeTab === 'train_schedules') headers.unshift('train_name');

        const uniqueHeaders = [...new Set(headers)];


        return (
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            {uniqueHeaders.map(header => <th key={header} scope="col" className="px-6 py-3">{header.replace(/_/g, ' ')}</th>)}
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((item) => (
                            <tr key={item.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                {uniqueHeaders.map(header => (
                                    <td key={`${item.id}-${header}`} className="px-6 py-4">
                                        {(() => {
                                            let value = item[header];
                                             if ((header === 'name' || header === 'title') && typeof item[header] === 'object' && item[header] !== null) {
                                                value = item[header][language] || item[header]['en'];
                                            }
                                            if ((header === 'origin_id' || header === 'destination_id')) {
                                                const city = cities.find(c => c.id === value);
                                                return city ? (city.name?.en || 'Unknown') : value;
                                            }
                                             if (header === 'bus_type_id') {
                                                const type = bus_types.find(t => t.id === value);
                                                return type ? (type.name?.en || 'Unknown') : value;
                                            }
                                             if (header === 'train_type_id') {
                                                const type = train_types.find(t => t.id === value);
                                                return type ? (type.name?.en || 'Unknown') : value;
                                            }
                                            if (typeof value === 'boolean') {
                                                if (header === 'is_featured' && value) {
                                                    return <Star className="h-5 w-5 text-yellow-500 fill-current" />;
                                                }
                                                if (header === 'is_visible') {
                                                     return value ? <Eye className="h-5 w-5 text-green-500" /> : <EyeOff className="h-5 w-5 text-red-500" />;
                                                }
                                                return value ? 'Yes' : 'No';
                                            }
                                            if (typeof value === 'string' && (value.startsWith('http') || value.startsWith('data:image'))) {
                                                return <img src={value} alt={header} className="h-10 w-10 object-cover rounded-md" />;
                                            }
                                            return value;
                                        })()}
                                    </td>
                                ))}
                                <td className="px-6 py-4 flex items-center gap-2">
                                    <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}><Edit className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" onClick={() => handleDelete(item)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };


  return (
    <>
      <Helmet>
        <title>Admin Panel - Infolanka</title>
      </Helmet>
      <div className="p-4 sm:p-6 lg:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{TABS[activeTab]?.label || 'Admin'}</h2>
               <div className="flex items-center gap-4 w-full sm:w-auto">
                  { activeTab !== 'site_settings' && 
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input 
                            placeholder="Search..." 
                            className="pl-10 w-full" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                  }
                  {activeTab !== 'contact_submissions' && activeTab !== 'site_settings' && (
                      <Button onClick={handleAddNew} className="flex-shrink-0">
                          <PlusCircle className="mr-2 h-4 w-4" /> Add New
                      </Button>
                  )}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
              {renderTable()}
            </div>
            
            { activeTab !== 'site_settings' &&
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-2 py-4">
                <div className="flex-1 text-sm text-muted-foreground">
                  Total {filteredData.length} row(s).
                </div>
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 lg:space-x-8">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">Rows per page</p>
                    <Select
                      value={`${rowsPerPage}`}
                      onValueChange={(value) => handleRowsPerPageChange(value)}
                    >
                      <SelectTrigger className="h-8 w-[70px]">
                        <SelectValue placeholder={rowsPerPage} />
                      </SelectTrigger>
                      <SelectContent side="top">
                        {[10, 20, 30, 40, 50].map((pageSize) => (
                          <SelectItem key={pageSize} value={`${pageSize}`}>
                            {pageSize}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {totalPages > 1 && (
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }} disabled={currentPage === 1} />
                          </PaginationItem>
                          {getPaginationItems()}
                          <PaginationItem>
                            <PaginationNext href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }} disabled={currentPage === totalPages}/>
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                  )}
                </div>
              </div>
            }

          </motion.div>
        </AnimatePresence>
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{currentItem ? 'Edit' : 'Add'} {TABS[activeTab]?.label}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
            {renderFormFields()}
            <DialogFooter className="col-span-1 md:col-span-3">
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>This action cannot be undone. This will permanently delete the item.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmDelete} disabled={isSubmitting} className="bg-red-600 hover:bg-red-700">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Delete'}
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </>
  );
};

export default AdminPanel;
