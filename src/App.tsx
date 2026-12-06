import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CompanyPage, EquipmentPage, ProcessPage, ServicesOverviewPage } from './pages/CorePages';
import {
  IndustriesOverviewPage,
  IndustryDetailPage,
  ProjectDetailPage,
  ProjectsOverviewPage,
} from './pages/IndustriesAndProjectsPages';
import {
  ContactPage,
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  QuotePage,
  ResourceArticlePage,
  ResourcesOverviewPage,
  TermsPage,
} from './pages/ResourcesContactLegalPages';

function RouteContent() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/company' || path === '/about') return <CompanyPage />;
  if (path === '/services') return <ServicesOverviewPage />;
  if (path.startsWith('/services/')) {
    return <ServiceDetailPage slug={path.replace('/services/', '')} />;
  }
  if (path === '/equipment') return <EquipmentPage />;
  if (path === '/industries') return <IndustriesOverviewPage />;
  if (path.startsWith('/industries/')) {
    return <IndustryDetailPage slug={path.replace('/industries/', '')} />;
  }
  if (path === '/projects') return <ProjectsOverviewPage />;
  if (path.startsWith('/projects/')) {
    return <ProjectDetailPage slug={path.replace('/projects/', '')} />;
  }
  if (path === '/process' || path === '/work-process') return <ProcessPage />;
  if (path === '/resources' || path === '/blog') return <ResourcesOverviewPage />;
  if (path.startsWith('/resources/')) {
    return <ResourceArticlePage slug={path.replace('/resources/', '')} />;
  }
  if (path === '/quote' || path === '/request-a-quote') return <QuotePage />;
  if (path === '/contact' || path === '/contact-us') return <ContactPage />;
  if (path === '/faq' || path === '/faqs') return <FaqPage />;
  if (path === '/privacy-policy') return <PrivacyPolicyPage />;
  if (path === '/terms-and-conditions') return <TermsPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#030712] text-white">
        <Navbar />
        <main className="flex-1">
          <RouteContent />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
