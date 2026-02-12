"use client";

import Link from "next/link";
import Image from "next/image";
import { siteInfo } from "@/constants";

export default function Header() {
    return (
        <header className="sticky-header site-header header-style-1 mobile-sider-drawer-menu">
            <div className="main-bar-wraper navbar-expand-lg">
                <div className="main-bar">
                    {/* NAV Toggle Button */}
                    <button
                        id="mobile-side-drawer"
                        data-target=".header-nav"
                        data-toggle="collapse"
                        type="button"
                        className="navbar-toggler collapsed"
                    >
                        <span className="sr-only">Toggle navigation</span>
                        <span className="icon-bar icon-bar-first"></span>
                        <span className="icon-bar icon-bar-two"></span>
                        <span className="icon-bar icon-bar-three"></span>
                    </button>

                    <div className="logo-header">
                        <div className="logo-header-inner logo-header-one">
                            <Link href="/">
                                <Image
                                    src="/images/Triply Logo.png"
                                    alt="Triply - Explore Sri Lanka"
                                    width={150}
                                    height={50}
                                    priority
                                />
                            </Link>
                        </div>
                    </div>

                    {/* MAIN Nav */}
                    <div className="nav-animation header-nav navbar-collapse collapse d-flex justify-content-end">
                        <ul className="nav navbar-nav">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                            <li className="has-child">
                                <a href="javascript:;">Destinations</a>
                                <ul className="sub-menu">
                                    <li><Link href="/destinations/sigiriya">Sigiriya</Link></li>
                                    <li><Link href="/destinations/kandy">Kandy</Link></li>
                                    <li><Link href="/destinations/galle">Galle</Link></li>
                                    <li><Link href="/destinations/ella">Ella</Link></li>
                                    <li><Link href="/destinations/mirissa">Mirissa</Link></li>
                                    <li><Link href="/destinations/yala">Yala National Park</Link></li>
                                    <li><Link href="/destinations/nuwara-eliya">Nuwara Eliya</Link></li>
                                    <li><Link href="/destinations/trincomalee">Trincomalee</Link></li>
                                </ul>
                            </li>
                            <li className="has-child">
                                <a href="javascript:;">Tours</a>
                                <ul className="sub-menu">
                                    <li><Link href="/tours/cultural">Cultural Tours</Link></li>
                                    <li><Link href="/tours/wildlife">Wildlife Safari</Link></li>
                                    <li><Link href="/tours/beach">Beach Holidays</Link></li>
                                    <li><Link href="/tours/adventure">Adventure Tours</Link></li>
                                    <li><Link href="/tours/honeymoon">Honeymoon Packages</Link></li>
                                    <li><Link href="/tours/all">View All Tours</Link></li>
                                </ul>
                            </li>
                            <li><Link href="/locations">Locations</Link></li>
                            <li><Link href="/itinerary">Itinerary</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Header Right Section */}
                    <div className="extra-nav header-1-nav">
                        <div className="extra-cell one">
                            <div className="header-search">
                                <a href="#search" className="header-search-icon">
                                    <i className="bi bi-search"></i>
                                </a>
                            </div>
                        </div>
                        <div className="extra-cell two trv-r-section-block">
                            <a href="javascript:;" className="navSidebar-button">
                                <span className="trv-nev-line1"></span>
                                <span className="trv-nev-line2"></span>
                                <span className="trv-nev-line1"></span>
                                <b className="trv-new-info-btn">Info</b>
                            </a>
                        </div>
                    </div>

                    {/* SITE Search */}
                    <div id="search">
                        <span className="close-btn">X</span>
                        <form role="search" id="searchform" action="/search" method="get" className="radius-xl">
                            <div className="input-group">
                                <input
                                    className="form-control"
                                    name="q"
                                    type="search"
                                    placeholder="Search destinations, tours..."
                                />
                                <span className="input-group-append">
                                    <button type="button" className="search-btn">
                                        <i className="bi bi-search"></i>
                                    </button>
                                </span>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Sidebar popup Item */}
            <div className="xs-sidebar-group info-group">
                <div className="xs-overlay xs-bg-black"></div>
                <div className="xs-sidebar-widget">
                    <div className="sidebar-widget-container">
                        <div className="widget-heading">
                            <a href="#" className="close-side-widget">
                                <i className="bi bi-x-square-fill"></i>
                            </a>
                        </div>
                        <div className="sidebar-textwidget">
                            <div className="sidebar-info-contents">
                                <div className="content-inner">
                                    <div className="content-box">
                                        <div className="trv-side-pnl-info">
                                            <div className="trv-side-pnl-logo">
                                                <Image
                                                    src="/images/Triply Logo.png"
                                                    alt="Triply"
                                                    width={150}
                                                    height={50}
                                                />
                                            </div>
                                            <div className="trv-side-pnl-content">
                                                <div className="trv-side-pnl-content-mid">
                                                    <h3 className="trv-sm-title">Explore Sri Lanka</h3>
                                                    <h3 className="trv-lg-title">Your Dream Vacation Awaits</h3>
                                                    <p>{siteInfo.description}</p>
                                                </div>
                                                <h3 className="trv-sm-title">Popular Tour Packages</h3>
                                                <ul className="trv-side-pnl-plan">
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$299</h2>
                                                        <span>Cultural Tour</span>
                                                    </li>
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$449</h2>
                                                        <span>Beach Package</span>
                                                    </li>
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$1,299</h2>
                                                        <span>Full Island</span>
                                                    </li>
                                                </ul>
                                                <ul className="social-icons">
                                                    <li>
                                                        <a href="https://www.facebook.com/triply.lk">
                                                            <i className="bi bi-facebook"></i>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.instagram.com/triply.lk">
                                                            <i className="bi bi-instagram"></i>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.twitter.com/triply_lk">
                                                            <i className="bi bi-twitter-x"></i>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://wa.me/94112345678">
                                                            <i className="bi bi-whatsapp"></i>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
