import {
  Hero,
  About,
  CameraFeatures,
  CameraDesign,
  Prints,
  PresetGallery,
  PresetDetails,
  PhoneApp,
  Footer,
} from './components/sections';
import { Preloader, OrderPopup } from './components/overlays';
import { Motion } from './components/motion';
export default function Home() {
  return (
    <div className="page-wrapper">
      <Preloader />
      <OrderPopup />
      <main className="main-wrapper">
        <Hero />
        <About />
        <CameraFeatures />
        <CameraDesign />
        <Prints />
        <PresetGallery />
        <PresetDetails />
        <PhoneApp />
        <Footer />
      </main>
      <Motion />
    </div>
  );
}
