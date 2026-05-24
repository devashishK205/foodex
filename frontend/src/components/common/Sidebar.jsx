import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Store, Edit, PlusSquare, UtensilsCrossed, FileText } from 'lucide-react';

const Sidebar = ({ role }) => {
   // Dynamic links based on the authenticated role
   const links = {
     owner: [
       { name: 'Dashboard', path: '/home', icon: <LayoutDashboard size={20} /> },
       { name: 'Add Shop', path: '/home/add-shop', icon: <Store size={20} /> },
       { name: 'Edit Shop', path: '/home/edit-shop', icon: <Edit size={20} /> },
       { name: 'Add Food', path: '/home/add-food', icon: <PlusSquare size={20} /> },
       { name: 'Manage Food', path: '/home/manage-food', icon: <UtensilsCrossed size={20} /> },
       { name: 'Orders', path: '/home/orders', icon: <FileText size={20} /> },
     ],
     user: [
       { name: 'Home', path: '/home', icon: <LayoutDashboard size={20} /> },
     ],
     deliveryboy: [
       { name: 'Dashboard', path: '/home', icon: <LayoutDashboard size={20} /> }
     ]
   };

   const currentLinks = links[role] || [];

   return (
     <div className="hidden lg:flex w-64 bg-white border-r border-gray-200 h-full flex-col py-6 px-4 font-sans shrink-0">
       <nav className="flex-1 space-y-2">
         {currentLinks.map((link) => (
           <NavLink 
             key={link.name} 
             to={link.path}
             end={link.path === '/home'}
             className={({ isActive }) => 
               `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                 isActive 
                   ? 'bg-black text-white shadow-sm' 
                   : 'text-gray-600 hover:bg-gray-100 hover:text-black'
               }`
             }
           >
             {link.icon}
             <span>{link.name}</span>
           </NavLink>
         ))}
       </nav>
     </div>
   );
};

export default Sidebar;
