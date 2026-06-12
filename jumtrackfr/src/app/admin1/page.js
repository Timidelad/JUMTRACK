"use client"
import { Users, Archive, ChartLine, Play, Bell, SearchCheck, TriangleAlert } from 'lucide-react';
import { useEffect, useState } from "react";
import Topbar from '../components/admin/Topbar';
import Sidebar from '../components/admin/Sidebar';
import axios from "@/lib/axios";

export default function AdminDashboard() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [dashboardData, setDashboardData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const email = localStorage.getItem('adminEmail');
            const token = localStorage.getItem('adminToken');
            console.log(email)
            console.log(token)
            try {
                const response = await axios.get("/admin-dashboard", {
                    params: { email },
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.status === 200) {
                    setDashboardData(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
                setDashboardData([]);
            }
        };
        fetchData();
    }, [])

    console.log(dashboardData);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }
    return (
        <div>
            {/* top bar */}
            <Topbar toggleMenu={toggleMenu} />
            {isMenuOpen && <Sidebar toggleMenu={toggleMenu} />}
            <Sidebar />
            {/* overview */}
            <div className='mx-5 mt-22 md:ml-[22%]'>
                <div className='flex items-center gap-2.5 '>
                    <hr className='w-5 h-0.5 rounded-full text-[#F05A28]' />
                    <div className="text-[#F05A28] text-[0.68rem] font-bold tracking-[0.18em] uppercase">OVERVIEW</div>
                </div>
                <h2 className='text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight font-instrument'>System Analytics</h2>
                <p className='mt-1.5 text-sm text-ink-3 font-light'>Overview of platform activity and scraping performance</p>
                <div className=" grid grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-[#F05A28]/9 border border-[#F05A28]/9'><Users color='#F05A28' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Total user</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.totalUsers}</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-[#F05A28]/9 border border-[#F05A28]/9'><Archive color='#F05A28' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Total Products</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.totalProducts}</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-[#F05A28]/9 border border-[#F05A28]/9'><ChartLine color='#F05A28' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Total Trackings</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.totalTrackings}</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-[#F05A28]/9 border border-[#F05A28]/9'><Play color='#F05A28' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Active Trackings</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.activeTrackings}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-[#F05A28]/9 border border-[#F05A28]/9'><Bell color='#F05A28' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Notification Sent (24h)</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.notificationsLast24h}</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-emerald-50 border border-emerald-200'><SearchCheck color='#27b472' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Scrape Success Rate</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.scrapesSuccessRate}</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-[15px]">
                        <div className='inline-flex rounded-[10px] p-2 bg-red-50 border border-red-200 '><TriangleAlert color='#f87171' /></div>
                        <div>
                            <h3 className="relative text-xs font-medium text-ink-3 my-1.5 tracking-wide">Unsuccessful Scrapes</h3>
                            <p className="relative text-3xl font-extrabold text-ink tracking-tight leading-none font-instrument">{dashboardData.unsuccessfulScrapes}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}