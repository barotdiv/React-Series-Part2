import { useState } from "react";

const Dashboard = () => {
    // Quick Settings State
    const [settings, setSettings] = useState({
        notifications: true,
        analytics: false,
        sound: true,
    });

    // Profile State
    const [isFollowed, setIsFollowed] = useState(false);
    const [followersCount, setFollowersCount] = useState(14205);

    const handleFollow = () => {
        setIsFollowed(!isFollowed);
        setFollowersCount(prev => isFollowed ? prev - 1 : prev + 1);
    };

    const toggleSetting = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Welcome Banner Widget */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-8 text-white shadow-xl shadow-indigo-500/10">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-10 w-72 h-72 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />
                
                <div className="relative z-10 max-w-2xl">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white mb-4 tracking-wider uppercase">
                        Vite + Tailwind v4 Active
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                        Welcome to your Premium Workspace
                    </h2>
                    <p className="text-indigo-100 text-lg font-light leading-relaxed">
                        Toggle the theme in the navigation bar to witness the real-time responsive color transition. Everything is seamlessly coordinated.
                    </p>
                </div>
            </div>

            {/* Main Widget Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Profile Card Widget */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">Profile Spotlight</span>
                            <span className="flex h-2.5 w-2.5 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                        </div>
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-2xl shadow-inner">
                                    DB
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white dark:border-slate-900">
                                    ✓
                                </div>
                            </div>
                            <div>
                                <div className="font-bold text-lg text-slate-800 dark:text-slate-100">Div Barot</div>
                                <p className="text-sm text-slate-400 dark:text-slate-500">Creative Lead @ ThemeSwitch</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 py-3 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl mb-6 text-center">
                            <div>
                                <span className="block font-bold text-slate-700 dark:text-slate-200">128</span>
                                <span className="text-xs text-slate-400 dark:text-slate-500">Shots</span>
                            </div>
                            <div>
                                <span className="block font-bold text-slate-700 dark:text-slate-200">
                                    {(followersCount / 1000).toFixed(1)}k
                                </span>
                                <span className="text-xs text-slate-400 dark:text-slate-500">Followers</span>
                            </div>
                            <div>
                                <span className="block font-bold text-slate-700 dark:text-slate-200">432</span>
                                <span className="text-xs text-slate-400 dark:text-slate-500">Following</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleFollow}
                        className={`w-full py-2.5 rounded-xl font-semibold transition-all duration-300 cursor-pointer ${
                            isFollowed
                                ? "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60"
                                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/10 active:scale-[0.98]"
                        }`}
                    >
                        {isFollowed ? "Following" : "Follow"}
                    </button>
                </div>

                {/* Statistics Widget */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-6">
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">Performance Metric</span>
                        <select className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 text-slate-600 dark:text-slate-300 font-medium">
                            <option>This Week</option>
                            <option>Last Month</option>
                        </select>
                    </div>

                    <div className="mb-6">
                        <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">Weekly Page Views</span>
                        <div className="flex items-baseline space-x-2 mt-1">
                            <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">45,231</span>
                            <span className="text-xs font-semibold text-emerald-500 flex items-center">
                                <svg className="w-3.5 h-3.5 mr-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                                +12.4%
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="text-slate-500 dark:text-slate-400">Direct Traffic</span>
                                <span className="text-slate-700 dark:text-slate-300">70%</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full" style={{ width: "70%" }} />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="text-slate-500 dark:text-slate-400">Referrals</span>
                                <span className="text-slate-700 dark:text-slate-300">22%</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-indigo-500 to-blue-500 h-full rounded-full" style={{ width: "22%" }} />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="text-slate-500 dark:text-slate-400">Social Media</span>
                                <span className="text-slate-700 dark:text-slate-300">8%</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full" style={{ width: "8%" }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Controls Widget */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase block mb-6">Preferences</span>
                    
                    <div className="space-y-5">
                        {/* Control Item 1 */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Push Notifications</h4>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Alert me about new updates</p>
                            </div>
                            <button
                                onClick={() => toggleSetting("notifications")}
                                className={`w-11 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${
                                    settings.notifications ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-850"
                                }`}
                            >
                                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                    settings.notifications ? "translate-x-5" : ""
                                }`} />
                            </button>
                        </div>

                        {/* Control Item 2 */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Real-time Analytics</h4>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Enable deep reporting data</p>
                            </div>
                            <button
                                onClick={() => toggleSetting("analytics")}
                                className={`w-11 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${
                                    settings.analytics ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-850"
                                }`}
                            >
                                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                    settings.analytics ? "translate-x-5" : ""
                                }`} />
                            </button>
                        </div>

                        {/* Control Item 3 */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Audio Feedback</h4>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Sound effects on toggle actions</p>
                            </div>
                            <button
                                onClick={() => toggleSetting("sound")}
                                className={`w-11 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${
                                    settings.sound ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-850"
                                }`}
                            >
                                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                    settings.sound ? "translate-x-5" : ""
                                }`} />
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Row - Recent Activity */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100">Recent System Activity</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Live operational events tracked below</p>
                    </div>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">View Audit Logs</span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    <div className="py-3.5 flex items-center justify-between group cursor-pointer first:pt-0">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-350 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Project Configured Successfully</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Setup with package.json settings and Tailwind CSS v4</p>
                            </div>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500">2 mins ago</span>
                    </div>

                    <div className="py-3.5 flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-350 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Theme State Sync Completed</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Mounted theme provider state successfully</p>
                            </div>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500">10 mins ago</span>
                    </div>

                    <div className="py-3.5 flex items-center justify-between group cursor-pointer last:pb-0">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-350 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Guest Session Started</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500">Anonymous visitor connected from local network port</p>
                            </div>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500">1 hour ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
