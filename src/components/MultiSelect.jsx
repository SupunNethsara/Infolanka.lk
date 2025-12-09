
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const MultiSelect = ({ 
    options = [], 
    selected = [], 
    onChange, 
    placeholder = "Select items...", 
    searchPlaceholder = "Search...",
    className 
}) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef(null);

    // Handle clicking outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = useMemo(() => {
        if (!search) return options;
        return options.filter(option => 
            option.label.toLowerCase().includes(search.toLowerCase())
        );
    }, [options, search]);

    const handleSelect = (id) => {
        const newSelected = selected.includes(id)
            ? selected.filter(item => item !== id)
            : [...selected, id];
        onChange(newSelected);
    };

    const handleRemove = (e, id) => {
        e.stopPropagation();
        onChange(selected.filter(item => item !== id));
    };

    const selectedLabels = selected.map(id => {
        const option = options.find(o => o.value === id);
        return option ? option.label : id;
    });

    return (
        <div className={cn("relative", className)} ref={dropdownRef}>
            <Button
                type="button"
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between h-auto min-h-[2.5rem] py-2 px-3 bg-white dark:bg-slate-950"
                onClick={() => setOpen(!open)}
            >
                <div className="flex flex-wrap gap-1 text-left">
                    {selected.length === 0 && <span className="text-muted-foreground">{placeholder}</span>}
                    {selected.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                             {selected.length <= 3 ? (
                                selectedLabels.map((label, idx) => (
                                    <span key={selected[idx]} className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 dark:bg-green-900 dark:text-green-100">
                                        {label}
                                        <div 
                                            className="cursor-pointer hover:text-red-500" 
                                            onClick={(e) => handleRemove(e, selected[idx])}
                                        >
                                            <X className="h-3 w-3" />
                                        </div>
                                    </span>
                                ))
                            ) : (
                                <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full dark:bg-green-900 dark:text-green-100">
                                    {selected.length} selected
                                </span>
                            )}
                        </div>
                    )}
                </div>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
            
            {open && (
                <div className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-md shadow-lg">
                    <div className="p-2 border-b border-gray-100 dark:border-slate-800">
                         <div className="relative">
                            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder={searchPlaceholder}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-8 h-8 text-sm"
                                autoFocus
                            />
                        </div>
                    </div>
                    <div className="max-h-60 overflow-auto p-1">
                        {filteredOptions.length === 0 ? (
                            <div className="py-6 text-center text-sm text-gray-500">No options found.</div>
                        ) : (
                            filteredOptions.map((option) => (
                                <div
                                    key={option.value}
                                    className={cn(
                                        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer",
                                        selected.includes(option.value) && "bg-green-50 dark:bg-green-900/20 text-green-900 dark:text-green-100"
                                    )}
                                    onClick={() => handleSelect(option.value)}
                                >
                                    <div className={cn("mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary", 
                                        selected.includes(option.value) ? "bg-green-600 border-green-600 text-white" : "opacity-50 [&_svg]:invisible"
                                    )}>
                                        <Check className={cn("h-3 w-3")} />
                                    </div>
                                    <span>{option.label}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MultiSelect;
