import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const initialMockAssets = [
  // --- LAPTOPS ---
  { id: 'AST-101', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Unassigned', status: 'Available', serialNumber: 'PF4FES3G', purchaseDate: '', notes: 'Admin', quantity: 4 },
  { id: 'AST-102', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Pavan', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-103', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Ajit Biswas', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-104', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Gopi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-105', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-106', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Ravi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Developer', quantity: 1 },
  { id: 'AST-107', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Amrit', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Developer', quantity: 1 },
  { id: 'AST-108', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Suraj', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Developer', quantity: 1 },
  { id: 'AST-109', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Saurabh', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Admin', quantity: 1 },
  { id: 'AST-110', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Mrinal', status: 'In Use', serialNumber: 'PF5520DF', purchaseDate: '', notes: 'Product number: 21HFS06', quantity: 1 },
  { id: 'AST-111', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-1', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Admin', quantity: 1 },
  { id: 'AST-112', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-2', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Accounts', quantity: 1 },
  { id: 'AST-113', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-3', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-114', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-4', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-115', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-5', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-116', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-6', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-117', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-7', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Admin', quantity: 1 },
  { id: 'AST-118', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-8', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-119', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-9', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Developer', quantity: 1 },
  { id: 'AST-120', name: 'CPU Desktop HP', category: 'Desktop', assignedTo: 'WS-10', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-121', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'WS-11', status: 'In Repair', serialNumber: '', purchaseDate: '', notes: 'Not working | Developer', quantity: 1 },
  { id: 'AST-122', name: 'CPU Desktop HP', category: 'Desktop', assignedTo: 'WS-12', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-123', name: 'CPU Desktop HP', category: 'Desktop', assignedTo: 'WS-13', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-124', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Drishti', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Admin', quantity: 1 },
  { id: 'AST-125', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Harsh', status: 'In Use', serialNumber: '', purchaseDate: '', notes: 'Developer', quantity: 1 },
  { id: 'AST-126', name: 'Lenovo Thinkpad P16v', category: 'Laptop', assignedTo: 'Sourav', status: 'In Use', serialNumber: '', purchaseDate: '2026-01-05', notes: 'Intel Core Ultra', quantity: 1 },
  { id: 'AST-127', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Krunal Raval', status: 'In Use', serialNumber: '21KX05500', purchaseDate: '2026-02-18', notes: '', quantity: 1 },
  { id: 'AST-128', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Gladwin', status: 'In Use', serialNumber: '21MES03A00', purchaseDate: '2026-03-30', notes: '', quantity: 1 },
  { id: 'AST-129', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Armaan', status: 'In Use', serialNumber: 'PW0NMG62', purchaseDate: '2026-05-21', notes: 'Developer | MTM: 21SKA0J51G', quantity: 1 },
  { id: 'AST-130', name: 'Lenovo Laptop', category: 'Laptop', assignedTo: 'Anagh', status: 'In Use', serialNumber: 'PW0NMGBQ', purchaseDate: '2026-05-21', notes: 'Engineer | MTM: 21SKA0J5IG', quantity: 1 },

  // --- MONITORS ---
  { id: 'AST-201', name: 'Samsung Office Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'Working', quantity: 4 },
  { id: 'AST-202', name: 'LG Office Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'Working', quantity: 7 },
  { id: 'AST-203', name: 'Dell Office Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 10 },
  { id: 'AST-204', name: 'Acer Monitor', category: 'Monitor', assignedTo: 'Pavan', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-205', name: 'LG Monitor', category: 'Monitor', assignedTo: 'Mrinal', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-206', name: 'Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'Working', quantity: 2 },
  { id: 'AST-207', name: 'New Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '2025-12-15', notes: 'received', quantity: 2 },
  { id: 'AST-208', name: 'Samsung New Monitor', category: 'Monitor', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 2 }, // Consolidated duplicates
  { id: 'AST-209', name: 'Samsung New Monitor', category: 'Monitor', assignedTo: 'Krunal Raval', status: 'In Use', serialNumber: '', purchaseDate: '2026-02-25', notes: '', quantity: 1 },

  // --- MOUSE ---
  { id: 'AST-301', name: 'Dell Office Mouse', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 14 },
  { id: 'AST-302', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 4 },
  { id: 'AST-303', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-304', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Pavan', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-305', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Ajit Biswas', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-306', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Gopi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-307', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-308', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Mrinalkanti Ray', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-309', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Ravi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-310', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Suraj', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-311', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'Amrit', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-312', name: 'Dell Mouse', category: 'Accessory', assignedTo: 'WS-12', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-313', name: 'New Mouse', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '2025-12-23', notes: '', quantity: 1 },

  // --- KEYBOARD ---
  { id: 'AST-401', name: 'Keyboard', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 11 },
  { id: 'AST-402', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 4 },
  { id: 'AST-403', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-404', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Pavan', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-405', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Ajit Biswas', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-406', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Gopi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-407', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-408', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Mrinalkanti Ray', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-409', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Ravi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-410', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Suraj', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-411', name: 'Dell Keyboard', category: 'Accessory', assignedTo: 'Amrit', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },

  // --- HEADPHONES ---
  { id: 'AST-501', name: 'Office Headphone', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 9 },
  { id: 'AST-502', name: 'Headphone', category: 'Accessory', assignedTo: 'Pavan', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-503', name: 'Headphone', category: 'Accessory', assignedTo: 'Ajit Biswas', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-504', name: 'Headphone', category: 'Accessory', assignedTo: 'Gopi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-505', name: 'Headphone', category: 'Accessory', assignedTo: 'Mrinalkanti Ray', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-506', name: 'Headphone', category: 'Accessory', assignedTo: 'Ravi', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-507', name: 'Headphone', category: 'Accessory', assignedTo: 'Suraj', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-508', name: 'Headphone', category: 'Accessory', assignedTo: 'Amrit', status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },

  // --- USB-C HUB ---
  { id: 'AST-601', name: 'USB-C Hub', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 10 },
  { id: 'AST-602', name: 'USB-C Hub', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 4 },

  // --- KEYBOARD PAD ---
  { id: 'AST-701', name: 'Office Keyboard Pad', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 9 },
  { id: 'AST-702', name: 'Keyboard Pad', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 4 },

  // --- HDMI CABLE ---
  { id: 'AST-801', name: 'Office HDMI Cable', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },

  // --- MISC ITEMS ---
  { id: 'AST-901', name: 'Air cooler', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-902', name: 'Flower Pot', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 9 },
  { id: 'AST-903', name: 'Stand Structure', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 6 },
  { id: 'AST-904', name: 'Extension box', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 7 }, // Consolidated duplicates
  { id: 'AST-905', name: 'Wifi Router', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-906', name: 'RAM-DDR5-5600', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'CRUCIAL | 48 GB', quantity: 1 },
  { id: 'AST-907', name: 'Seagate Expansion', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '2025-12-23', notes: 'Seagate Expansion 1TB External HDD', quantity: 1 },
  { id: 'AST-908', name: 'HDMI to DP port cable', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-909', name: 'Sandisk', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'Pen drive Ultra USB 3.0 256 GB | 20TB', quantity: 1 },
  { id: 'AST-910', name: 'Seagate HDD 20TB', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
  { id: 'AST-911', name: '28.5-55 cm Adjustable Metal Tray', category: 'Furniture', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: 'Adjustable Under Desk Cable Organizer', quantity: 1 },
  { id: 'AST-912', name: 'Vertical Air Cooler', category: 'Other', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 2 },
  { id: 'AST-913', name: 'GVM 64GB Pen drive', category: 'Accessory', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 },
];

export default function Dashboard({ handleLogout }) {
  const [activeTab, setActiveTab] = useState('assets'); 
  const [searchTerm, setSearchTerm] = useState('');
  
  // Using v15 keys to force load the updated asset data
  const [assets, setAssets] = useState(() => {
    const saved = localStorage.getItem('hanomi_assets_v15');
    if (saved) return JSON.parse(saved);
    return initialMockAssets;
  });

  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('hanomi_employees_v15');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.filter(n => n !== 'Unassigned' && !n.startsWith('WS-'));
    }
    return [...new Set(initialMockAssets.map(a => a.assignedTo).filter(n => n !== 'Unassigned' && !n.startsWith('WS-')))];
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('hanomi_audit_logs_v15');
    if (saved) return JSON.parse(saved);
    return [
      { id: Date.now().toString(), message: 'Consolidated keyboard items in Office Inventory.', timestamp: new Date().toISOString() }
    ];
  });

  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
  const [newEmployeeName, setNewEmployeeName] = useState('');

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [assetForm, setAssetForm] = useState({
    id: '', name: '', category: 'Laptop', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1
  });

  const [expandedGroups, setExpandedGroups] = useState({});
  const toggleGroup = (emp) => {
    setExpandedGroups(prev => ({ ...prev, [emp]: !prev[emp] }));
  };

  const toggleAllGroups = (groupsList) => {
    const anyCollapsed = groupsList.some(grp => expandedGroups[grp] === false);
    const newState = { ...expandedGroups };
    groupsList.forEach(grp => {
      newState[grp] = anyCollapsed;
    });
    setExpandedGroups(newState);
  };

  useEffect(() => { localStorage.setItem('hanomi_assets_v15', JSON.stringify(assets)); }, [assets]);
  useEffect(() => { localStorage.setItem('hanomi_employees_v15', JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem('hanomi_audit_logs_v15', JSON.stringify(auditLogs)); }, [auditLogs]);

  const logAction = (message) => {
    const newLog = { id: Date.now().toString() + Math.random(), message, timestamp: new Date().toISOString() };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const openAddAssetModal = () => {
    setEditingAsset(null);
    setAssetForm({ id: '', name: '', category: 'Laptop', assignedTo: 'Unassigned', status: 'Available', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 });
    setIsAssetModalOpen(true);
  };

  const openAddAssetForEmployee = (empName) => {
    setEditingAsset(null);
    setAssetForm({ id: '', name: '', category: 'Laptop', assignedTo: empName, status: 'In Use', serialNumber: '', purchaseDate: '', notes: '', quantity: 1 });
    setIsAssetModalOpen(true);
  };

  const openEditAssetModal = (asset) => {
    setEditingAsset(asset.id);
    setAssetForm({ 
      ...asset, 
      serialNumber: asset.serialNumber || '', 
      purchaseDate: asset.purchaseDate || '', 
      notes: asset.notes || '',
      quantity: asset.quantity || 1
    });
    setIsAssetModalOpen(true);
  };

  const handleSaveAsset = (e) => {
    e.preventDefault();
    const formattedAsset = { 
      ...assetForm, 
      id: assetForm.id || `AST-${Date.now().toString().slice(-6)}`,
      quantity: Number(assetForm.quantity) || 1 
    };
    
    if (editingAsset) {
      // Editing an existing asset
      setAssets(assets.map(a => a.id === editingAsset ? formattedAsset : a));
      logAction(`Modified asset: ${formattedAsset.name} (Qty: ${formattedAsset.quantity})`);
    } else {
      // Adding a NEW asset -> Check if a similar one already exists!
      const existingAsset = assets.find(a => 
        a.name.trim().toLowerCase() === formattedAsset.name.trim().toLowerCase() &&
        a.assignedTo === formattedAsset.assignedTo &&
        a.status === formattedAsset.status
      );

      if (existingAsset) {
        // If similar exists, merge quantities instead of creating a new row
        setAssets(assets.map(a => 
          a.id === existingAsset.id 
            ? { ...a, quantity: a.quantity + formattedAsset.quantity } 
            : a
        ));
        logAction(`Grouped similar asset: Added +${formattedAsset.quantity} to existing "${existingAsset.name}"`);
      } else {
        // Doesn't exist, create new row
        setAssets([formattedAsset, ...assets]);
        logAction(`Added new asset row: ${formattedAsset.name} (Qty: ${formattedAsset.quantity})`);
      }
    }
    
    if (formattedAsset.assignedTo !== 'Unassigned' && !employees.includes(formattedAsset.assignedTo)) {
      setEmployees([...employees, formattedAsset.assignedTo]);
      logAction(`Auto-created employee profile for: ${formattedAsset.assignedTo}`);
    }
    
    setIsAssetModalOpen(false);
  };

  const handleDeleteAsset = (id, name) => {
    if (window.confirm(`Are you sure you want to permanently delete asset "${name}" (${id})?`)) {
      setAssets(assets.filter(a => a.id !== id));
      logAction(`Deleted asset row: ${name} (${id})`);
    }
  };

  const updateQuantity = (id, delta) => {
    setAssets(assets.map(a => {
      if (a.id === id) {
        const newQty = Math.max(1, (Number(a.quantity) || 1) + delta);
        return { ...a, quantity: newQty };
      }
      return a;
    }));
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const name = newEmployeeName.trim();
    if (name && !employees.includes(name)) {
      setEmployees([...employees, name]);
      logAction(`Manually added employee: ${name}`);
    }
    setNewEmployeeName('');
    setIsEmployeeModalOpen(false);
  };

  const handleDeleteEmployee = (employeeName) => {
    if (window.confirm(`Are you sure you want to remove "${employeeName}"? Their assigned assets will be marked as Unassigned.`)) {
      setAssets(assets.map(a => {
        if (a.assignedTo === employeeName) {
          return { ...a, assignedTo: 'Unassigned', status: 'Available' };
        }
        return a;
      }));
      setEmployees(employees.filter(emp => emp !== employeeName));
      logAction(`Removed: ${employeeName}. Their assets were marked Unassigned.`);
      if (selectedEmployee === employeeName) setSelectedEmployee(null);
    }
  };

  const isOfficeGroup = (name) => name === 'Unassigned' || name.startsWith('WS-');

  const officeAssetGroups = [...new Set(assets.map(a => a.assignedTo).filter(isOfficeGroup))];
  const sortedOfficeGroups = officeAssetGroups.sort((a, b) => {
    if (a === 'Unassigned') return -1;
    if (b === 'Unassigned') return 1;
    return a.localeCompare(b);
  });

  const filteredOfficeGroups = sortedOfficeGroups.filter(grp => 
    grp.toLowerCase().includes(searchTerm.toLowerCase()) || 
    assets.some(a => a.assignedTo === grp && (
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.serialNumber && a.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()))
    ))
  );

  const officeAssetsFlat = assets.filter(a => isOfficeGroup(a.assignedTo));

  const totalAssets = officeAssetsFlat.reduce((sum, a) => sum + (Number(a.quantity) || 1), 0);
  const availableAssets = officeAssetsFlat.filter(a => a.status === 'Available').reduce((sum, a) => sum + (Number(a.quantity) || 1), 0);
  const inUseAssets = officeAssetsFlat.filter(a => a.status === 'In Use').reduce((sum, a) => sum + (Number(a.quantity) || 1), 0);
  const inRepairAssets = officeAssetsFlat.filter(a => a.status === 'In Repair').reduce((sum, a) => sum + (Number(a.quantity) || 1), 0);

  const filteredEmployees = employees.filter(emp => 
    emp.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const employeeAssets = selectedEmployee 
    ? assets.filter(asset => asset.assignedTo === selectedEmployee) 
    : [];

  const employeeTotalQty = employeeAssets.reduce((sum, a) => sum + (Number(a.quantity) || 1), 0);

  const getStatusClass = (status) => {
    switch(status) {
      case 'In Use': return 'in-use';
      case 'Available': return 'available';
      case 'In Repair': return 'in-repair';
      default: return '';
    }
  };

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  };

  const renderAssetTable = (groupsToRender, emptyMessage) => (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th style={{ paddingLeft: '2.5rem' }}>Serial No.</th>
            <th style={{ textAlign: 'center' }}>Name</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {groupsToRender.map(grp => {
            const grpAssets = assets.filter(a => a.assignedTo === grp);
            const isExpanded = expandedGroups[grp] !== false; 
            
            return (
              <React.Fragment key={grp}>
                <tr 
                  className="group-header-row" 
                  onClick={() => toggleGroup(grp)}
                  style={{ cursor: 'pointer', background: '#f8fafc', borderTop: '2px solid var(--surface-border)' }}
                >
                  <td style={{ padding: '0.75rem 1rem', paddingLeft: '2.5rem', width: '50px' }}>
                    <span style={{ display: 'inline-block', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', color: 'var(--text-secondary)' }}>
                      ▶
                    </span>
                  </td>
                  <td colSpan="1" style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary-color)' }}>{grp === 'Unassigned' ? 'Office Inventory' : grp}</span>
                      <span style={{ marginLeft: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        ({grpAssets.length} items)
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <button 
                        className="btn-primary" 
                        style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                        onClick={(e) => { e.stopPropagation(); openAddAssetForEmployee(grp); }}
                      >
                        + Assign Item
                      </button>
                    </div>
                  </td>
                </tr>
                {isExpanded && grpAssets.map((asset, idx) => {
                  const rowNumber = String(idx + 1).padStart(3, '0');
                  return (
                  <tr key={`grp-${asset.id}`}>
                    <td style={{ color: 'var(--text-secondary)', paddingLeft: '2.5rem' }}>{rowNumber}</td>
                    <td style={{ fontWeight: 600, color: '#000', textAlign: 'center' }}>
                      {asset.name} {asset.quantity > 1 && <span style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>(Qty: {asset.quantity})</span>}
                      {asset.serialNumber && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 400, marginTop: '0.25rem' }}>SN: {asset.serialNumber}</div>}
                    </td>
                    <td>
                      <div className="action-group" style={{ justifyContent: 'center' }}>
                        <button className="btn-edit" onClick={(e) => { e.stopPropagation(); openEditAssetModal(asset); }}>Edit</button>
                        <button className="btn-danger" onClick={(e) => { e.stopPropagation(); handleDeleteAsset(asset.id, asset.name); }}>Remove</button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
                {isExpanded && grpAssets.length === 0 && (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '1.5rem', paddingLeft: '2.5rem' }}>
                      No assets in {grp}.
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
          {groupsToRender.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-logo" style={{ alignItems: 'center' }}>
          <img src="/logo.png" alt="Hanomi Logo" style={{ height: '36px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '0.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#000', margin: 0, lineHeight: 1 }}>Assets</h1>
            {auditLogs.length > 0 && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem', fontWeight: 500 }}>
                Last updated: {formatDate(auditLogs[0].timestamp)}
              </span>
            )}
          </div>
        </div>
        <div>
          <button className="btn-outline" onClick={handleLogout}>Sign Out</button>
        </div>
      </header>

      <div className="tabs-nav">
        <button className={`tab-btn ${activeTab === 'assets' ? 'active' : ''}`} onClick={() => setActiveTab('assets')}>
          Hanomi Office Assets
        </button>
        <button className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>
          Hanomi Employees
        </button>
        <button className={`tab-btn ${activeTab === 'audit' ? 'active' : ''}`} onClick={() => setActiveTab('audit')}>
          Audit Logs
        </button>
      </div>

      {activeTab === 'assets' && (
        <>
          <div className="dashboard-grid">
            <div className="stat-card glass-panel">
              <span className="stat-title">Office Assets Total</span>
              <span className="stat-value">{totalAssets}</span>
            </div>
            <div className="stat-card glass-panel" style={{borderTop: '4px solid var(--success-color)'}}>
              <span className="stat-title">Available</span>
              <span className="stat-value">{availableAssets}</span>
            </div>
            <div className="stat-card glass-panel" style={{borderTop: '4px solid #3b82f6'}}>
              <span className="stat-title">In Use</span>
              <span className="stat-value">{inUseAssets}</span>
            </div>
            <div className="stat-card glass-panel" style={{borderTop: '4px solid var(--danger-color)'}}>
              <span className="stat-title">In Repair</span>
              <span className="stat-value">{inRepairAssets}</span>
            </div>
          </div>

          <div className="main-content glass-panel">
            <div className="controls-bar" style={{ padding: '1.5rem 1.5rem 1rem' }}>
              <input 
                type="text" 
                placeholder="Search office pool by name, ID, or serial..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className="btn-outline" 
                  onClick={() => toggleAllGroups(filteredOfficeGroups)}
                >
                  {filteredOfficeGroups.some(grp => expandedGroups[grp] === false) ? 'Expand All' : 'Collapse All'}
                </button>
                <button className="btn-primary" onClick={openAddAssetModal}>+ Add Office Asset</button>
              </div>
            </div>

            <div style={{ padding: '0 1.5rem', marginBottom: '0.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', fontWeight: 'bold' }}>1. Office Space Assets / Office Inventory</h2>
            </div>
            {renderAssetTable(filteredOfficeGroups.filter(grp => grp === 'Unassigned'), "No inventory assets found.")}

            <div style={{ padding: '0 1.5rem', marginTop: '2rem', marginBottom: '0.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', fontWeight: 'bold' }}>2. Work Station in Office</h2>
            </div>
            {renderAssetTable(filteredOfficeGroups.filter(grp => grp.startsWith('WS-')), "No workstation assets found.")}
          </div>
        </>
      )}

      {activeTab === 'employees' && (
        <>
          <div className="main-content glass-panel" style={{ minHeight: '500px' }}>
            <div className="controls-bar" style={{ padding: '1.5rem 1.5rem 1rem' }}>
              <input 
                type="text" 
                placeholder="Search employees by name..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className="btn-outline" 
                  onClick={() => toggleAllGroups(filteredEmployees)}
                >
                  {filteredEmployees.some(grp => expandedGroups[grp] === false) ? 'Expand All' : 'Collapse All'}
                </button>
                <button className="btn-primary" onClick={() => setIsEmployeeModalOpen(true)}>+ Add Employee</button>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th style={{ paddingLeft: '2.5rem' }}>Serial No.</th>
                    <th style={{ textAlign: 'center' }}>Name</th>
                    <th style={{ textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map(emp => {
                    const empAssets = assets.filter(a => a.assignedTo === emp);
                    const isExpanded = expandedGroups[emp] !== false; 
                    
                    return (
                      <React.Fragment key={emp}>
                        <tr 
                          className="group-header-row" 
                          onClick={() => toggleGroup(emp)}
                          style={{ cursor: 'pointer', background: '#f8fafc', borderTop: '2px solid var(--surface-border)' }}
                        >
                          <td style={{ padding: '0.75rem 1rem', paddingLeft: '2.5rem', width: '50px' }}>
                            <span style={{ display: 'inline-block', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', color: 'var(--text-secondary)' }}>
                              ▶
                            </span>
                          </td>
                          <td colSpan="1" style={{ padding: '0.75rem 1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary-color)' }}>{emp}</span>
                              <span style={{ marginLeft: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                ({empAssets.length} items)
                              </span>
                            </div>
                          </td>
                          <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                              <button 
                                className="btn-primary" 
                                style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                                onClick={(e) => { e.stopPropagation(); openAddAssetForEmployee(emp); }}
                              >
                                + Assign Item
                              </button>
                              <button 
                                className="btn-danger" 
                                style={{ marginLeft: '0.5rem', padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                                onClick={(e) => { e.stopPropagation(); handleDeleteEmployee(emp); }}
                              >
                                Remove Employee
                              </button>
                            </div>
                          </td>
                        </tr>
                        {isExpanded && empAssets.map((asset, idx) => {
                          const rowNumber = String(idx + 1).padStart(3, '0');
                          return (
                          <tr key={`emp-${asset.id}`}>
                            <td style={{ color: 'var(--text-secondary)', paddingLeft: '2.5rem' }}>{rowNumber}</td>
                            <td style={{ fontWeight: 600, color: '#000', textAlign: 'center' }}>
                              {asset.name} {asset.quantity > 1 && <span style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>(Qty: {asset.quantity})</span>}
                              {asset.serialNumber && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 400, marginTop: '0.25rem' }}>SN: {asset.serialNumber}</div>}
                            </td>
                            <td>
                              <div className="action-group" style={{ justifyContent: 'center' }}>
                                <button className="btn-edit" onClick={(e) => { e.stopPropagation(); openEditAssetModal(asset); }}>Edit</button>
                                <button className="btn-danger" onClick={(e) => { e.stopPropagation(); handleDeleteAsset(asset.id, asset.name); }}>Remove</button>
                              </div>
                            </td>
                          </tr>
                          );
                        })}
                        {isExpanded && empAssets.length === 0 && (
                          <tr>
                            <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '1.5rem', paddingLeft: '2.5rem' }}>
                              No assets assigned to {emp}.
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
                        No employees found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'audit' && (
        <>
          <div className="main-content glass-panel" style={{ minHeight: '500px' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>System Audit Logs</h2>
              <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Chronological history of all actions performed in the dashboard.</p>
            </div>
            <div className="audit-log-list">
              {auditLogs.map((log) => (
                <div key={log.id} className="audit-log-item">
                  <div className="audit-log-content">
                    {log.message}
                  </div>
                  <div className="audit-log-time">
                    {formatDate(log.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Add Employee Modal */}
      {isEmployeeModalOpen && (
        <div className="modal-overlay" onClick={() => setIsEmployeeModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Employee</h2>
              <button className="close-btn" onClick={() => setIsEmployeeModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddEmployee}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="e.g. Sarah Connor" value={newEmployeeName} onChange={(e) => setNewEmployeeName(e.target.value)} required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-outline" onClick={() => setIsEmployeeModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Employee</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Details Modal Removed In Favor of Accordion Table */}

      {/* Asset Form Modal */}
      {isAssetModalOpen && (
        <div className="modal-overlay" style={{ zIndex: 1001 }} onClick={() => setIsAssetModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingAsset ? 'Edit Asset' : 'Add New Asset'}</h2>
              <button className="close-btn" onClick={() => setIsAssetModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleSaveAsset}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Asset Name <span style={{color: 'red'}}>*</span></label>
                  <input type="text" placeholder="e.g. Lenovo Laptop" value={assetForm.name} onChange={(e) => setAssetForm({...assetForm, name: e.target.value})} required />
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Quantity <span style={{color: 'red'}}>*</span></label>
                  <input type="number" min="1" value={assetForm.quantity} onChange={(e) => setAssetForm({...assetForm, quantity: e.target.value})} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Serial Number</label>
                  <input type="text" placeholder="e.g. C02XD0H" value={assetForm.serialNumber} onChange={(e) => setAssetForm({...assetForm, serialNumber: e.target.value})} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Purchase Date</label>
                  <input type="text" placeholder="dd-mm-yyyy" value={assetForm.purchaseDate} onChange={(e) => setAssetForm({...assetForm, purchaseDate: e.target.value})} />
                </div>
              </div>

              <div className="form-group">
                <label>Employee Name (Assigned To) <span style={{color: 'red'}}>*</span></label>
                <input type="text" placeholder="e.g. John Doe (or 'Unassigned')" value={assetForm.assignedTo} onChange={(e) => setAssetForm({...assetForm, assignedTo: e.target.value})} required />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Category</label>
                  <select value={assetForm.category} onChange={(e) => setAssetForm({...assetForm, category: e.target.value})}>
                    <option>Laptop</option>
                    <option>Desktop</option>
                    <option>Monitor</option>
                    <option>Phone</option>
                    <option>Tablet</option>
                    <option>Accessory</option>
                    <option>Furniture</option>
                    <option>Software</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Status</label>
                  <select value={assetForm.status} onChange={(e) => setAssetForm({...assetForm, status: e.target.value})}>
                    <option>In Use</option>
                    <option>Available</option>
                    <option>In Repair</option>
                    <option>Retired</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Internal Notes</label>
                <textarea 
                  placeholder="Any extra details, location info, or repair notes..." 
                  value={assetForm.notes} 
                  onChange={(e) => setAssetForm({...assetForm, notes: e.target.value})}
                  rows="2"
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn-outline" onClick={() => setIsAssetModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
