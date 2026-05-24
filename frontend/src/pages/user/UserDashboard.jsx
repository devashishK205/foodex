import React, { useState, useEffect } from 'react';
import SearchBar from '../../components/user/SearchBar';
import Category from '../../components/user/Category';
import { ShoppingCart, Store, MapPin, Pizza } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import headerImg from '../../assets/images/foodexheader.png';
import { toast } from 'react-toastify';

const UserDashboard = () => {
    const [viewMode, setViewMode] = useState('food'); // 'food' or 'shops'
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [foodItems, setFoodItems] = useState([]);
    const [shops, setShops] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch both food and shops
                const [foodRes, shopRes] = await Promise.all([
                    fetch(`${serverUrl}/api/item/get-all-food-items`, { credentials: 'include' }),
                    fetch(`${serverUrl}/api/shop/get-all`, { credentials: 'include' })
                ]);
                
                const foodData = await foodRes.json();
                const shopData = await shopRes.json();
                
                if (foodData.items) setFoodItems(foodData.items);
                if (shopData.shops) setShops(shopData.shops);
                
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleAddToCart = (food) => {
        dispatch(addToCart({ food }));
        // Professional toast feedback
        toast.success(`${food.name} added to cart!`);
    };

    const filteredFood = foodItems.filter(food => {
        const matchesCategory = activeCategory === 'All' || food.category === activeCategory;
        const matchesSearch = food.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              food.shop?.name?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const filteredShops = shops.filter(shop => {
        return shop.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
               shop.city?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {/* Hero Section with Header Image */}
            <div className="w-full h-64 sm:h-80 md:h-[450px] mb-8 sm:mb-12 rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden relative shadow-2xl group">
                <img 
                    src={headerImg} 
                    alt="Foodex Header" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 md:p-16">
                    <div className="max-w-2xl animate-in fade-in slide-in-from-top-4 duration-1000">
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-3 sm:mb-4 leading-tight tracking-tight">
                            Delicious food, <br/> 
                            <span className="text-orange-500">Delivered</span> to you.
                        </h2>
                        <p className="text-gray-200 text-sm sm:text-lg md:text-xl font-semibold max-w-md sm:max-w-lg mb-4 sm:mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                            Discover the best food and drinks from hundreds of top-rated local restaurants.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-10 gap-6 sm:gap-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                    {viewMode === 'food' ? 'What are you craving?' : 'Available Shops'}
                </h1>
                
                <div className="flex gap-2 sm:gap-3 items-center w-full sm:w-auto">
                    <button 
                        onClick={() => navigate('/home/orders')} 
                        className="flex-1 sm:flex-none text-center bg-white border border-gray-100 text-gray-700 font-bold px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-all shadow-sm"
                    >
                        Orders
                    </button>
                    <button 
                        onClick={() => navigate('/home/cart')} 
                        className="flex items-center gap-2 bg-orange-50 text-orange-500 font-medium px-4 py-2 rounded-full hover:bg-orange-100 transition-colors relative"
                    >
                        <ShoppingCart size={20} />
                        Cart
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
            
            {/* Toggle Switcher */}
            <div className="flex bg-gray-100 p-1 w-fit rounded-lg mb-6 shadow-inner">
                <button 
                    onClick={() => setViewMode('food')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-md font-medium transition-all ${viewMode === 'food' ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Pizza size={18} /> Foods
                </button>
                <button 
                    onClick={() => setViewMode('shops')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-md font-medium transition-all ${viewMode === 'shops' ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Store size={18} /> Shops
                </button>
            </div>
            
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            
            {/* Show category filter only when in food mode */}
            {viewMode === 'food' && (
                <Category activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            )}
            
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                </div>
            ) : (
                <>
                    {viewMode === 'food' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredFood.length > 0 ? (
                                filteredFood.map(food => (
                                    <div key={food._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                        <img src={food.image} alt={food.name} className="w-full h-48 object-cover" />
                                        <div className="p-4">
                                            <div className="flex justify-between items-start">
                                                <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">{food.category}</span>
                                                {food.type?.foodType === 'veg' ? (
                                                    <span className="w-4 h-4 border border-green-500 flex items-center justify-center rounded-sm">
                                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                    </span>
                                                ) : food.type?.foodType === 'non-veg' ? (
                                                    <span className="w-4 h-4 border border-red-500 flex items-center justify-center rounded-sm">
                                                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                                    </span>
                                                ) : null}
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-800 mt-1 line-clamp-1">{food.name}</h3>
                                            
                                            {food.shop && (
                                                <p className="flex items-center text-gray-500 text-xs mt-1">
                                                    <Store size={12} className="mr-1" />
                                                    {food.shop.name}
                                                </p>
                                            )}
                                            
                                            <div className="flex items-center justify-between mt-4">
                                                <span className="text-xl font-bold text-gray-900">₹{food.price}</span>
                                                <button 
                                                    onClick={() => handleAddToCart(food)}
                                                    className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full transition-colors flex items-center justify-center"
                                                    aria-label="Add to Cart"
                                                >
                                                    <ShoppingCart size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-12 text-center text-gray-500">
                                    No food items found matching your search.
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-2">
                            {filteredShops.length > 0 ? (
                                filteredShops.map(shop => (
                                    <div key={shop._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                                        {shop.image ? (
                                            <img src={shop.image} alt={shop.name} className="w-full h-56 object-cover" />
                                        ) : (
                                            <div className="w-full h-56 bg-gray-100 flex items-center justify-center text-gray-400">
                                                <Store size={48} />
                                            </div>
                                        )}
                                        <div className="p-6">
                                            <h3 className="text-2xl font-bold text-gray-800">{shop.name}</h3>
                                            <p className="flex items-start text-gray-500 mt-3 text-sm">
                                                <MapPin size={18} className="mr-2 text-orange-500 shrink-0 mt-0.5" />
                                                <span>
                                                    {shop.address}, {shop.city}, {shop.state}
                                                </span>
                                            </p>
                                            <div className="mt-6 pt-4 border-t border-gray-100">
                                                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm">
                                                    View Menu
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-16 flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 border-dashed">
                                    <Store size={64} className="text-gray-300 mb-4" />
                                    <h2 className="text-xl font-bold text-gray-600 mb-2">No shops found</h2>
                                    <p className="text-gray-400 text-center max-w-md">We couldn't find any shops matching your criteria. Please try a different search term.</p>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default UserDashboard;