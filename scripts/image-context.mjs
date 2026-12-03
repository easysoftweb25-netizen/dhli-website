export const specialtyImages = {
  'cardiology-2':'cardiac-care.webp',
  'cardio-thoracic-vascular-surgery':'surgery.webp',
  'pulmonology-critical-care-sleep-medicine-2':'lung-imaging.webp',
  'oncology-medical-surgical':'cancer-care.webp',
  orthopaedics:'joint-care.webp',
  nephrology:'kidney-care.webp',
  diabetology:'diabetes-care.webp',
  'internal-medicine':'consultation.webp',
  'general-minimal-access':'surgery.webp',
  'dental-1':'dental-care.webp',
  neurology:'brain-care.webp',
  gastroenterology:'digestive-care.webp',
  'bariatric-weight-loss-surgery':'metabolic-care.webp'
};

export const packageImages = ['heart-checkup.webp','diabetes-care.webp','lung-imaging.webp','bone-checkup.webp','senior-checkup.webp','consultation.webp','preventive-health.webp'];
export const articleImages = ['blood-donor-day.webp','tavi-treatment.webp','cardiac-team.webp'];
export const pageImages = {
  appt:'consultation.webp',
  contact:'building.webp',
  'health-packages':'preventive-health.webp',
  'patient-care':'consultation.webp',
  'internationl-patient':'consultation.webp',
  'second-opinion':'cardiac-care.webp',
  'all-doctor':'hospital.webp',
  'find-a-doctor':'hospital.webp',
  radiology:'lung-imaging.webp',
  'non-invasive-lab':'cardiac-care.webp',
  physiotherapy:'joint-care.webp',
  'emergency-care':'surgery.webp',
  // Hero images for the remaining pages, chosen to match each page's topic. Doctor pages use the doctor's own portrait, never stock people.
  specialities:'hospital.webp',
  'rtcl_listing/dr-kamal-k-sethi':'kamal-sethi.webp',
  'rtcl_listing/dr-kabir-sethi':'kabir-sethi.webp',
  'rtcl_listing/dr-anshu-priya':'anshu-priya.webp',
  'rtcl_listing/dr-ashok-k-gupta':'ashok-gupta.webp',
  'rtcl_listing/dr-vinod-mittal':'vinod-mittal.webp',
  'infrastructure-facility':'building.webp',
  'quality-accrediations':'hospital-source.webp',
  'vision-mission':'hospital.webp',
  'chairman-msg':'management-kamal-sethi.webp',
  'key-management':'building.webp',
  'opd-timings':'consultation.webp',
  'tpa-corporate-information':'preventive-health.webp',
  'patient-reviews-feedback':'consultation.webp',
  'emergency-services':'hospital-source.webp',
  'ambulance-services':'hospital-source.webp',
  laboratory:'diabetes-care.webp',
  'blood-bank':'diabetes-care.webp',
  pharmacy:'hospital.webp',
  'news-and-events':'building.webp',
  'world-blood-donor-day-give-blood-save-lives':'blood-donor-day.webp',
  'tavi-tavr-transcatheter-aortic-valve-implantation-replacement':'heart-source.webp',
  'aortic-valve-was-replaced-tavi-by-the-team-of-dr-kk-sethi-and-dr-kabir-sethi':'cardiac-care.webp',
  'test-7':'lung-imaging.webp',
  'test-6':'lung-imaging.webp',
  'test-5':'lung-imaging.webp',
  'test-4':'preventive-health.webp',
  'test-3':'heart-source.webp',
  'test-2':'cardiac-care.webp',
  'test-1':'heart-source.webp',
  'press-releases':'building.webp',
  'photo-gallery':'building.webp',
  'video-gallery':'hospital-source.webp',
  'kmy-yatries-testimonials':'consultation.webp'
};
// Any page without a mapping still gets a hero image.
export const defaultBannerImage = 'hospital.webp';

// How a banner image should sit in its frame: portraits keep the face, posters show in full.
export const bannerFit = {
  'management-kamal-sethi.webp':'banner-photo-portrait',
  'kamal-sethi.webp':'banner-photo-portrait',
  'kabir-sethi.webp':'banner-photo-portrait',
  'anshu-priya.webp':'banner-photo-portrait',
  'ashok-gupta.webp':'banner-photo-portrait',
  'vinod-mittal.webp':'banner-photo-portrait',
  'blood-donor-day.webp':'banner-photo-contain'
};

// Alt text for images that are not in image-manifest.json.
export const imageAlts = {
  'hospital.webp':'Doctor holding a stethoscope in a hospital corridor',
  'hospital-source.webp':'Doctor with a stethoscope in a hospital corridor, patients in the background',
  'heart-source.webp':'Illustration of a human heart with an ECG trace',
  'surgery-source.webp':'Surgical team operating in a theatre',
  'surgery.webp':'Surgical team at work',
  'building.webp':'Hospital building rendering from DHLI’s original website'
};
