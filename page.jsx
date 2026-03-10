import { motion } from "framer-motion";
import { Users, BadgeDollarSign, CalendarDays, Trophy, ShieldCheck, UserPlus, Building2, Star, ArrowRight, CheckCircle2, QrCode, ClipboardCheck } from "lucide-react";

import { useEffect, useState } from "react";

// Google Sheets / Apps Script endpoints
// Replace these with your own deployed URLs
const SHEETS_API = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
const APPLICATION_API = "https://script.google.com/macros/s/YOUR_APPLICATION_SCRIPT/exec";

export default function MomentumHandbookWebsite() {
  const [sheetMemberSeats, setSheetMemberSeats] = useState([]);
  const [sheetLeaderboard, setSheetLeaderboard] = useState([]);
  const [referrals, setReferrals] = useState([]);

  const [application, setApplication] = useState({});
  const [attendance, setAttendance] = useState([]);
  const [leaderboardSummary, setLeaderboardSummary] = useState([]);

  const referralFormUrl = "https://docs.google.com/forms/d/e/YOUR_REFERRAL_FORM_ID/viewform";

  useEffect(() => {
    loadSheetsData();
  }, []);

  async function loadSheetsData() {
    try {
      const res = await fetch(SHEETS_API);
      const data = await res.json();

      if (data.seats) setSheetMemberSeats(data.seats);
      if (data.leaderboard) setSheetLeaderboard(data.leaderboard);
      if (data.referrals) setReferrals(data.referrals);
      if (data.attendance) setAttendance(data.attendance);
      if (data.leaderboardSummary) setLeaderboardSummary(data.leaderboardSummary);
    } catch (err) {
      console.log("Sheets connection error", err);
    }
  }

  function handleInput(e) {
    setApplication({ ...application, [e.target.name]: e.target.value });
  }

  async function submitApplication() {
    try {
      await fetch(APPLICATION_API, {
        method: "POST",
        body: JSON.stringify(application),
      });

      alert("Application submitted successfully");
    } catch (err) {
      alert("Error submitting application");
    }
  }

  const founders = [
    { name: "Lauren Marshall", role: "Founder + Social Chair" },
    { name: "John Wilkerson", role: "Founder + Membership" },
  ];

  const board = [
    { name: "Kent", role: "Chair", note: "Yearly appointed position" },
    { name: "Kunal", role: "Treasurer", note: "Manages finances" },
    { name: "Josh", role: "Membership Support", note: "Supports recruitment and engagement" },
  ];

  const defaultMemberSeats = [
    { trade: "Real Estate Broker Agent", holder: "Lauren Marshall", status: "Filled" },
    { trade: "Wealth Management", holder: "Kunal Patel", status: "Filled" },
    { trade: "Mortgage Broker", holder: "John Wilkerson", status: "Filled" },
    { trade: "Commercial Real Estate", holder: "Justin Bannister", status: "Filled" },
    { trade: "Insurance Agent", holder: "James Stephens", status: "Filled" },
    { trade: "Land Management", holder: "Hunter Miller", status: "Filled" },
    { trade: "Locksmith", holder: "Hunter Marshall", status: "Filled" },
    { trade: "HVAC", holder: "Jackson Gardner & Jeremy Miller", status: "Filled" },
    { trade: "Hardscape", holder: "Max Laing", status: "Filled" },
    { trade: "Welding", holder: "Phillip Lavere", status: "Filled" },
    { trade: "Flooring", holder: "Darin White", status: "Filled" },
    { trade: "General Contractor", holder: "Josh Mason", status: "Filled" },
    { trade: "Structural Engineer", holder: "Zach Hayes", status: "Filled" },
    { trade: "Electrician", holder: "Wesley Thorpe", status: "Filled" },
    { trade: "Waste Management", holder: "Corey Williams", status: "Filled" },
    { trade: "Branding & Apparel", holder: "Kent Jones", status: "Filled" },
    { trade: "Hardware Retail", holder: "Stone & Jeff Gulley", status: "Filled" },
    { trade: "Therapist", holder: "Kara Mason", status: "Filled" },
    { trade: "Gym Owner", holder: "Corey Murtha", status: "Filled" },
    { trade: "Heavy Machinery Mechanic", holder: "Andrew Beach", status: "Filled" },
    { trade: "Barber", holder: "Austin Beck", status: "Filled" },
    { trade: "Landscaping", holder: "Tyler Newbanks", status: "Filled" },
  ];

  const defaultLeaderboard = [
    { name: "Member 1", referrals: 12, wins: "$18,500" },
    { name: "Member 2", referrals: 9, wins: "$11,200" },
    { name: "Member 3", referrals: 7, wins: "$8,950" },
  ];

  const onboardingSteps = [
    "Submit membership application",
    "Confirm trade exclusivity and fit",
    "Review dues and attendance expectations",
    "Sign code of ethics",
    "Attend first monthly meeting",
    "Complete member introduction and referral goals",
  ];

  const memberDirectory = [
    {
      name: "Lauren Marshall",
      industry: "Real Estate Broker Agent",
      category: "Founding Member",
      phone: "Add phone",
      email: "Add email",
      website: "Add website",
      linkedIn: "Add LinkedIn",
      cardUrl: "#",
      bio: "Trusted real estate professional focused on helping clients buy and sell with confidence.",
      referralSweetSpot: "Home buyers, sellers, relocations, and local market referrals",
    },
    {
      name: "Kunal Patel",
      industry: "Wealth Management",
      category: "Board Member",
      phone: "Add phone",
      email: "Add email",
      website: "Add website",
      linkedIn: "Add LinkedIn",
      cardUrl: "#",
      bio: "Helps clients build long-term financial plans and investment strategies.",
      referralSweetSpot: "Professionals, business owners, and families needing financial planning",
    },
    {
      name: "John Wilkerson",
      industry: "Mortgage Broker",
      category: "Founding Member",
      phone: "Add phone",
      email: "Add email",
      website: "Add website",
      linkedIn: "Add LinkedIn",
      cardUrl: "#",
      bio: "Mortgage professional connecting clients with financing solutions.",
      referralSweetSpot: "Home purchase, refinance, and borrower education referrals",
    },
    { name: "Justin Bannister", industry: "Commercial Real Estate", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Commercial real estate advisor.", referralSweetSpot: "Investors, tenants, and commercial property opportunities" },
    { name: "James Stephens", industry: "Insurance Agent", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Insurance professional helping protect families and businesses.", referralSweetSpot: "Personal and business insurance reviews" },
    { name: "Hunter Miller", industry: "Land Management", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Land management specialist.", referralSweetSpot: "Landowners, development prep, and property management needs" },
    { name: "Hunter Marshall", industry: "Locksmith", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Locksmith serving residential and commercial needs.", referralSweetSpot: "Residential lockouts, rekeying, and security upgrades" },
    { name: "Jackson Gardner", industry: "HVAC", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "HVAC professional focused on service and systems.", referralSweetSpot: "Residential service, replacements, and maintenance plans" },
    { name: "Jeremy Miller", industry: "HVAC", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "HVAC specialist supporting home comfort and performance.", referralSweetSpot: "AC, heating, and indoor comfort referrals" },
    { name: "Max Laing", industry: "Hardscape", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Hardscape builder creating outdoor living spaces.", referralSweetSpot: "Patios, retaining walls, and outdoor upgrades" },
    { name: "Phillip Lavere", industry: "Welding", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Welding specialist for custom and repair work.", referralSweetSpot: "Fabrication, repairs, and custom metal needs" },
    { name: "Darin White", industry: "Flooring", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Flooring expert helping upgrade residential spaces.", referralSweetSpot: "New flooring installs and replacement projects" },
    { name: "Josh Mason", industry: "General Contractor", category: "Board Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "General contractor managing residential projects.", referralSweetSpot: "Renovations, additions, and construction management" },
    { name: "Zach Hayes", industry: "Structural Engineer", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Structural engineer providing practical project guidance.", referralSweetSpot: "Structural reviews, plans, and engineering needs" },
    { name: "Wesley Thorpe", industry: "Electrician", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Electrician serving residential and light commercial projects.", referralSweetSpot: "Panel upgrades, repairs, and electrical installs" },
    { name: "Corey Williams", industry: "Waste Management", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Waste management provider for cleanup and disposal solutions.", referralSweetSpot: "Roll-off, project cleanup, and disposal needs" },
    { name: "Kent Jones", industry: "Branding & Apparel", category: "Board Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Branding and apparel partner helping businesses stand out.", referralSweetSpot: "Custom merch, uniforms, and brand identity needs" },
    { name: "Stone Gulley", industry: "Hardware Retail", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Hardware retail professional with practical project support.", referralSweetSpot: "Tools, materials, and project supply needs" },
    { name: "Jeff Gulley", industry: "Hardware Retail", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Hardware retail professional supporting customer projects.", referralSweetSpot: "Home improvement and contractor supply referrals" },
    { name: "Kara Mason", industry: "Therapist", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Therapist supporting mental wellness and personal growth.", referralSweetSpot: "Individuals and families seeking counseling support" },
    { name: "Corey Murtha", industry: "Gym Owner", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Fitness business owner helping clients improve health and performance.", referralSweetSpot: "Personal training, gym memberships, and wellness referrals" },
    { name: "Andrew Beach", industry: "Heavy Machinery Mechanic", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Mechanic focused on heavy machinery service and repairs.", referralSweetSpot: "Equipment diagnostics, repair, and maintenance" },
    { name: "Austin Beck", industry: "Barber", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Barber creating a strong client experience and consistent service.", referralSweetSpot: "Men’s grooming, cuts, and personal care referrals" },
    { name: "Tyler Newbanks", industry: "Landscaping", category: "Member", phone: "Add phone", email: "Add email", website: "Add website", linkedIn: "Add LinkedIn", cardUrl: "#", bio: "Landscaping professional improving curb appeal and outdoor spaces.", referralSweetSpot: "Maintenance, design, and outdoor enhancement referrals" },
  ];

  const sponsorTiers = [
    { name: "Breakfast Sponsor", price: "Monthly", detail: "Supports food and hospitality for the monthly meeting." },
    { name: "Workshop Sponsor", price: "Optional", detail: "Supports a guest speaker, training, or educational session." },
    { name: "Social Sponsor", price: "Optional", detail: "Helps underwrite networking socials and relationship-building events." },
  ];

  const meetingStructure = [
    "Wins / Losses",
    "Referral review",
    "Finance update (Kunal)",
    "Board decisions (if needed)",
    "Guest speaker or workshop",
    "Upcoming events",
  ];

  const ethics = [
    "Act with honesty, integrity, and professionalism.",
    "Respect the one-member-per-trade rule.",
    "Provide referrals in good faith.",
    "Protect confidentiality regarding client and member information.",
    "Contribute positively to meetings, socials, and group culture.",
    "Represent Momentum professionally in the community.",
  ];

  const membershipRules = [
    "One person from each trade or industry category.",
    "Current membership: 24 members.",
    "Guests are always allowed if their trade is not already represented.",
    "One mandatory monthly meeting.",
    "One optional monthly social that is highly encouraged.",
    "Members may miss up to 3 required meetings before exclusion review.",
    "Board members may receive compensation for time spent on meetings if 4 out of 5 decision-makers agree.",
  ];

  const referralHeaders = [
    "Date",
    "Referral Given By",
    "Referral Received By",
    "Client / Lead",
    "Trade",
    "Status",
    "Closed Revenue",
  ];

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(referralFormUrl)}`;
  

  const memberSeats = sheetMemberSeats.length ? sheetMemberSeats : defaultMemberSeats;

  const topReferrers = leaderboardSummary.length
    ? leaderboardSummary
    : sheetLeaderboard.length
      ? sheetLeaderboard
      : defaultLeaderboard;

  const sectionClass = "bg-white/90 backdrop-blur rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8";
  const cardClass = "bg-slate-50 rounded-2xl border border-slate-200 p-4";
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.45 },
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f8fafc,_#e2e8f0_45%,_#cbd5e1_100%)] text-slate-900">
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-12 -right-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-24">
          <motion.div {...fadeUp} className="max-w-4xl">
            
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm backdrop-blur mb-6">
              <Star className="h-4 w-4" /> Momentum Young Professionals Networking Group
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-[0.15em] leading-none uppercase">
              Momentum
            </h1>
            <div className="mt-4 text-lg md:text-xl text-amber-300 font-medium tracking-wide uppercase">
              Young Professionals Networking Group
            </div>
            <p className="mt-6 text-lg md:text-xl text-slate-200 leading-relaxed max-w-3xl">
              Built to feel exclusive, professional, and clear — with your bylaws, member expectations,
              leadership, onboarding, sponsorships, referral tracking, and application flow all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#bylaws" className="rounded-2xl bg-white text-slate-900 px-5 py-3 font-medium shadow hover:shadow-md transition inline-flex items-center gap-2">
                Explore Handbook <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#application" className="rounded-2xl border border-white/25 px-5 py-3 font-medium hover:bg-white/10 transition">
                Apply for Membership
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 md:py-14 space-y-8">
        <motion.section {...fadeUp} className="grid md:grid-cols-4 gap-4">
          {[
            { label: "Active Members", value: "24", icon: Users },
            { label: "Founding Member Dues", value: "$100", icon: BadgeDollarSign },
            { label: "New Member Dues", value: "$175", icon: UserPlus },
            { label: "Missed Meetings Allowed", value: "3", icon: CalendarDays },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="bg-white/90 rounded-3xl shadow-sm border border-slate-200 p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">{item.label}</div>
                  <Icon className="h-5 w-5 text-slate-500" />
                </div>
                <div className="text-3xl font-bold mt-3">{item.value}</div>
              </div>
            );
          })}
        </motion.section>

        <motion.section {...fadeUp} id="bylaws" className={sectionClass}>
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Bylaws & Group Overview</h2>
              <p className="text-slate-600 mt-2 max-w-3xl">
                Momentum exists to build trusted relationships, drive meaningful referrals, and support
                the personal and professional growth of each member.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200">
              One Member Per Trade
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Membership Rules</h3>
              <ul className="space-y-3">
                {membershipRules.map((rule) => (
                  <li key={rule} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" />
                    <span className="text-slate-700 leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Dues & Sponsorship</h3>
              <div className="space-y-4">
                <div className={cardClass}>
                  <div className="font-semibold">Founding Members (joined in 2025)</div>
                  <div className="text-slate-600 mt-1">$100 on a rolling 1-year basis.</div>
                </div>
                <div className={cardClass}>
                  <div className="font-semibold">Members joining in 2026 or later</div>
                  <div className="text-slate-600 mt-1">$175 on a rolling 1-year basis.</div>
                </div>
                <div className={cardClass}>
                  <div className="font-semibold">Monthly Sponsors</div>
                  <div className="text-slate-600 mt-1">Breakfast sponsorships are available each month to support the meeting experience.</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="grid lg:grid-cols-2 gap-8">
          <motion.div {...fadeUp} className={sectionClass}>
            <h2 className="text-2xl font-bold">Leadership</h2>
            <p className="text-slate-600 mt-2">Founders guide long-term direction, while the board supports ongoing operations and accountability.</p>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Founders</h3>
              <div className="space-y-3">
                {founders.map((person) => (
                  <div key={person.name} className={cardClass}>
                    <div className="font-semibold">{person.name}</div>
                    <div className="text-slate-600">{person.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Board Roles</h3>
              <div className="space-y-3">
                {board.map((person) => (
                  <div key={person.name} className={cardClass}>
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <div className="font-semibold">{person.name}</div>
                        <div className="text-slate-600">{person.role}</div>
                      </div>
                      <span className="text-sm rounded-full bg-white px-3 py-1 border border-slate-200 text-slate-600">{person.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <h2 className="text-2xl font-bold">Decision-Making & Business Setup</h2>
            <div className="mt-6 space-y-4">
              <div className={cardClass}>
                <div className="font-semibold">Board Voting</div>
                <div className="text-slate-600 mt-1">Major decisions follow a 3/5 vote structure.</div>
              </div>
              <div className={cardClass}>
                <div className="font-semibold">Founder Authority</div>
                <div className="text-slate-600 mt-1">If needed, founders make the final decision.</div>
              </div>
              <div className={cardClass}>
                <div className="font-semibold">Legal & Financial Setup</div>
                <div className="text-slate-600 mt-1">LLC in Lauren and John’s names under review, along with bank account setup.</div>
              </div>
            </div>
          </motion.div>
        </section>

        <motion.section {...fadeUp} className={sectionClass}>
          <div className="flex items-center justify-between gap-4 flex-col md:flex-row">
            <div>
              <h2 className="text-2xl font-bold">Monthly Meeting Structure</h2>
              <p className="text-slate-600 mt-2">Momentum blends accountability, referrals, education, and relationship-building into each meeting.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {meetingStructure.map((item, idx) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-sm text-slate-500">Step {idx + 1}</div>
                <div className="mt-2 text-lg font-semibold">{item}</div>
              </div>
            ))}
          </div>
        </motion.section>

        <section className="grid xl:grid-cols-3 gap-8">
          <motion.div {...fadeUp} className={`${sectionClass} xl:col-span-2`}>
            <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
              <div>
                <h2 className="text-2xl font-bold">Industry Seat Tracker</h2>
                <p className="text-slate-600 mt-2">A quick view of protected seats by trade to preserve Momentum’s exclusivity.</p>
              </div>
              <div className="rounded-2xl bg-amber-100 text-amber-900 px-4 py-2 text-sm font-medium border border-amber-200">
                Exclusive Membership Model
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              {memberSeats.map((seat) => (
                <div key={seat.trade} className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">{seat.trade}</div>
                      <div className="text-slate-500 text-sm mt-1">Seat Holder: {seat.holder}</div>
                    </div>
                    <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-sm text-slate-600">{seat.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <h2 className="text-2xl font-bold">Referral Leaderboard</h2>
            <p className="text-slate-600 mt-2">A simple way to celebrate contribution and momentum.</p>
            <div className="mt-6 space-y-4">
              {topReferrers.map((entry, index) => (
                <div key={entry.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-semibold">{index + 1}</div>
                      <div>
                        <div className="font-semibold">{entry.name}</div>
                        <div className="text-sm text-slate-500">{entry.referrals} referrals</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-500">Value Created</div>
                      <div className="font-semibold">{entry.wins || entry.revenue}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <motion.div {...fadeUp} className={sectionClass}>
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-slate-700" />
              <h2 className="text-2xl font-bold">Member Directory</h2>
            </div>
            <p className="text-slate-600 mt-2">A quick view of Momentum members and their protected industry seats.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4 max-h-[620px] overflow-y-auto pr-1">
              {memberDirectory.map((member) => (
                <div key={`${member.name}-${member.industry}`} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900 text-lg">{member.name}</div>
                      <div className="text-slate-600 mt-1 text-sm">{member.industry}</div>
                    </div>
                    <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 whitespace-nowrap">
                      {member.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-3">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Best Referral For</div>
                    <div className="mt-1 text-sm text-slate-700">{member.referralSweetSpot}</div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <a href={`tel:${member.phone}`} className="rounded-2xl bg-white border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-100 transition text-center">
                      Call
                    </a>
                    <a href={`mailto:${member.email}`} className="rounded-2xl bg-white border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-100 transition text-center">
                      Email
                    </a>
                    <a href={member.website} target="_blank" rel="noreferrer" className="rounded-2xl bg-white border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-100 transition text-center">
                      Website
                    </a>
                    <a href={member.cardUrl} target="_blank" rel="noreferrer" className="rounded-2xl bg-slate-900 text-white px-3 py-2 hover:bg-slate-800 transition text-center">
                      Digital Card
                    </a>
                  </div>
                  <a href={member.linkedIn} target="_blank" rel="noreferrer" className="mt-3 block text-sm text-slate-500 hover:text-slate-800 transition">
                    View LinkedIn
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <div className="flex items-center gap-3">
              <UserPlus className="h-6 w-6 text-slate-700" />
              <h2 className="text-2xl font-bold">New Member Onboarding</h2>
            </div>
            <p className="text-slate-600 mt-2">A structured path helps each new member integrate faster and contribute sooner.</p>
            <div className="mt-6 space-y-4">
              {onboardingSteps.map((step, idx) => (
                <div key={step} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-sm font-semibold shrink-0">
                    {idx + 1}
                  </div>
                  <div className="font-medium text-slate-800">{step}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-slate-700" />
              <h2 className="text-2xl font-bold">Sponsor Opportunities</h2>
            </div>
            <p className="text-slate-600 mt-2">Create visibility while helping fund a premium member experience.</p>
            <div className="mt-6 space-y-4">
              {sponsorTiers.map((tier) => (
                <div key={tier.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold">{tier.name}</div>
                    <span className="rounded-full bg-white px-3 py-1 border border-slate-200 text-sm text-slate-600">{tier.price}</span>
                  </div>
                  <div className="text-slate-600 mt-2">{tier.detail}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <motion.div {...fadeUp} className={sectionClass}>
            <div className="flex items-center gap-3">
              <ClipboardCheck className="h-6 w-6 text-slate-700" />
              <h2 className="text-2xl font-bold">Meeting Attendance Tracking</h2>
            </div>
            <p className="text-slate-600 mt-2">Track required monthly meeting attendance and quickly identify members approaching the 3-miss limit.</p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {['Member', 'Meetings Attended', 'Missed', 'Status'].map((header) => (
                      <th key={header} className="px-4 py-3 text-left font-semibold text-slate-700 border-b border-slate-200 whitespace-nowrap">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(attendance.length ? attendance : [
                    { member: 'Sample Member', attended: 9, missed: 1, status: 'Good Standing' },
                    { member: 'Sample Member 2', attended: 7, missed: 3, status: 'Review Needed' },
                  ]).map((row, idx) => (
                    <tr key={`${row.member}-${idx}`} className="odd:bg-white even:bg-slate-50/50">
                      <td className="px-4 py-4 border-b border-slate-100">{row.member}</td>
                      <td className="px-4 py-4 border-b border-slate-100">{row.attended}</td>
                      <td className="px-4 py-4 border-b border-slate-100">{row.missed}</td>
                      <td className="px-4 py-4 border-b border-slate-100">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium border ${row.status === 'Review Needed' ? 'bg-amber-100 text-amber-900 border-amber-200' : 'bg-emerald-100 text-emerald-900 border-emerald-200'}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <div className="flex items-center gap-3">
              <QrCode className="h-6 w-6 text-slate-700" />
              <h2 className="text-2xl font-bold">QR Code Referral Submission</h2>
            </div>
            <p className="text-slate-600 mt-2">Let members scan and submit referrals instantly from their phones using a Google Form or Airtable form.</p>
            <div className="mt-6 grid md:grid-cols-[220px_1fr] gap-6 items-center">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 flex items-center justify-center">
                <img src={qrCodeUrl} alt="Momentum referral QR code" className="h-[220px] w-[220px] rounded-2xl" />
              </div>
              <div className="space-y-4">
                <div className={cardClass}>
                  <div className="font-semibold">How it works</div>
                  <div className="text-slate-600 mt-2">The QR code opens your referral submission form. Each submission writes directly to Google Sheets, which updates the live tracker and leaderboard.</div>
                </div>
                <div className={cardClass}>
                  <div className="font-semibold">Recommended fields</div>
                  <div className="text-slate-600 mt-2">Date, referring member, receiving member, client/lead, trade, status, estimated revenue, and notes.</div>
                </div>
                <a href={referralFormUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 text-white px-5 py-3 font-medium hover:bg-slate-800 transition">
                  Open Referral Form <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="application" className="grid lg:grid-cols-2 gap-8">
          <motion.div {...fadeUp} className={sectionClass}>
            <h2 className="text-2xl font-bold">Membership Application</h2>
            <p className="text-slate-600 mt-2">A clean intake form for prospective members who want to join Momentum.</p>
            <div className="mt-6 grid gap-4">
              {[
                { label: "Full Name", name: "fullName", type: "text" },
                { label: "Company Name", name: "companyName", type: "text" },
                { label: "Industry / Trade", name: "industry", type: "text" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Phone Number", name: "phone", type: "text" },
                { label: "City", name: "city", type: "text" },
                { label: "Years in Profession", name: "yearsInProfession", type: "text" },
                { label: "How can Momentum help your business?", name: "momentumHelp", type: "textarea" },
                { label: "What value or referrals can you bring to the group?", name: "valueToGroup", type: "textarea" },
                { label: "Member who referred you (if applicable)", name: "referredBy", type: "text" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      value={application[field.name] || ""}
                      onChange={handleInput}
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 min-h-28 focus:outline-none focus:ring-2 focus:ring-slate-400"
                      placeholder={field.label}
                    />
                  ) : (
                    <input
                      name={field.name}
                      type={field.type}
                      value={application[field.name] || ""}
                      onChange={handleInput}
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-400"
                      placeholder={field.label}
                    />
                  )}
                </div>
              ))}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                By applying, prospective members agree to uphold Momentum’s standards, attendance expectations, and code of ethics.
              </div>
              <button onClick={submitApplication} className="rounded-2xl bg-slate-900 text-white px-5 py-3 font-medium hover:bg-slate-800 transition w-full sm:w-auto">
                Submit Application
              </button>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className={sectionClass}>
            <h2 className="text-2xl font-bold">Code of Ethics</h2>
            <p className="text-slate-600 mt-2">The standards that protect trust, exclusivity, and long-term value within the group.</p>
            <div className="mt-6 space-y-3">
              {ethics.map((rule) => (
                <div key={rule} className={cardClass}>
                  <div className="flex gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-slate-700 leading-relaxed">{rule}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-slate-200 p-4 bg-white">
              <div className="font-semibold">Member Commitment</div>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">
                I commit to following Momentum’s code of ethics and contributing to a trusted, high-value professional community.
              </p>
              <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm text-slate-500">
                <div className="border-b border-slate-300 pb-2">Member Signature</div>
                <div className="border-b border-slate-300 pb-2">Date</div>
              </div>
            </div>
          </motion.div>
        </section>

        <motion.section {...fadeUp} className={sectionClass}>
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <h2 className="text-2xl font-bold">Referral Tracking</h2>
              <p className="text-slate-600 mt-2">Use this framework to monitor referrals, outcomes, and measurable value created inside Momentum.</p>
            </div>
            <div className="rounded-2xl bg-slate-900 text-white px-4 py-2 text-sm font-medium inline-flex items-center gap-2">
              <Trophy className="h-4 w-4" /> Internal Accountability Tool
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            Automated leaderboard tip: create a Google Sheets formula or Apps Script summary from the Referrals tab so top referrers and total revenue refresh automatically on the site.
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {referralHeaders.map((header) => (
                    <th key={header} className="px-4 py-3 text-left font-semibold text-slate-700 border-b border-slate-200 whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(referrals.length ? referrals : Array.from({ length: 8 }).map(() => null)).map((row, rowIndex) => (
                  <tr key={rowIndex} className="odd:bg-white even:bg-slate-50/50">
                    {row ? (
                      <>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.date}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.from}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.to}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.client}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.trade}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.status}</td>
                        <td className="px-4 py-4 border-b border-slate-100 text-slate-700">{row.revenue}</td>
                      </>
                    ) : (
                      referralHeaders.map((header) => (
                        <td key={header} className="px-4 py-4 border-b border-slate-100 text-slate-400">
                          —
                        </td>
                      ))
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
