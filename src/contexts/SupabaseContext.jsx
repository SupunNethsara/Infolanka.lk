
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from "@/components/ui/use-toast";

const SupabaseDataContext = createContext();

export const SupabaseProvider = ({ children }) => {
  const [data, setData] = useState({
    destinations: [],
    allDestinations: [],
    services: [],
    service_categories: [],
    service_subcategories: [],
    blog_posts: [],
    blog_categories: [],
    banners: [],
    translations: [],
    districts: [],
    cities: [],
    bus_schedules: [],
    train_schedules: [],
    bus_types: [],
    train_types: [],
    site_settings: null,
  });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        destinationsRes,
        servicesRes,
        serviceCategoriesRes,
        serviceSubcategoriesRes,
        blogPostsRes,
        blogCategoriesRes,
        bannersRes,
        translationsRes,
        siteSettingsRes,
        districtsRes,
        citiesRes,
        busSchedulesRes,
        trainSchedulesRes,
        busTypesRes,
        trainTypesRes,
      ] = await Promise.all([
        supabase.from('destinations').select('*').order('id', { ascending: true }),
        supabase.from('services').select('*'),
        supabase.from('service_categories').select('*'),
        supabase.from('service_subcategories').select('*'),
        supabase.from('blog_posts').select('*'),
        supabase.from('blog_categories').select('*'),
        supabase.from('banners').select('*'),
        supabase.from('translations').select('*'),
        supabase.from('site_settings').select('*').limit(1).single(),
        supabase.from('districts').select('*'),
        supabase.from('cities').select('*'),
        supabase.from('bus_schedules').select('*'),
        supabase.from('train_schedules').select('*'),
        supabase.from('bus_types').select('*'),
        supabase.from('train_types').select('*'),
      ]);

      const checkError = (response, tableName) => {
        if (response.error) {
          console.error(`Error fetching ${tableName}:`, response.error);
          // Don't throw immediately to allow partial data loading
          return [];
        }
        return response.data;
      };

      const rawDestinations = checkError(destinationsRes, 'destinations') || [];
      const visibleDestinations = rawDestinations.filter(d => d.is_visible !== false);

      setData({
        allDestinations: rawDestinations,
        destinations: visibleDestinations,
        services: checkError(servicesRes, 'services') || [],
        service_categories: checkError(serviceCategoriesRes, 'service_categories') || [],
        service_subcategories: checkError(serviceSubcategoriesRes, 'service_subcategories') || [],
        blog_posts: checkError(blogPostsRes, 'blog_posts') || [],
        blog_categories: checkError(blogCategoriesRes, 'blog_categories') || [],
        banners: checkError(bannersRes, 'banners') || [],
        translations: checkError(translationsRes, 'translations') || [],
        site_settings: siteSettingsRes.data || null,
        districts: checkError(districtsRes, 'districts') || [],
        cities: checkError(citiesRes, 'cities') || [],
        bus_schedules: checkError(busSchedulesRes, 'bus_schedules') || [],
        train_schedules: checkError(trainSchedulesRes, 'train_schedules') || [],
        bus_types: checkError(busTypesRes, 'bus_types') || [],
        train_types: checkError(trainTypesRes, 'train_types') || [],
      });

    } catch (error) {
        console.error("Data fetching error:", error);
        toast({
            variant: "destructive",
            title: "Error fetching site data",
            description: "Could not load essential site information. Please try again later.",
        });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <SupabaseDataContext.Provider value={{ ...data, loading, refetch: fetchData }}>
      {children}
    </SupabaseDataContext.Provider>
  );
};

export const useSupabaseData = () => {
  const context = useContext(SupabaseDataContext);
  if (context === undefined) {
    throw new Error('useSupabaseData must be used within a SupabaseProvider');
  }
  return context;
};
