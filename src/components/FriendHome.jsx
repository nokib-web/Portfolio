import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bike, BookOpen, Coffee, Mountain, Pause, Play, X } from 'lucide-react';
import Swal from 'sweetalert2';
import emailjs from '@emailjs/browser';
import { appConfig } from '../config';
import { resolveAudioUrl } from '../utils/mediaUtils';
import { IDENTITY } from '../data/siteContent';

const EMAILJS_SERVICE_ID = 'service_wiecqoh';
const EMAILJS_TEMPLATE_ID = 'template_pd5vc1f';
const EMAILJS_PUBLIC_KEY = 'GS5FlBE6Yq_LGd1va';

const localChapterImages = [
  '/images/philosopher/retro_storybook_hills.jpg',
  '/images/philosopher/retro_storybook_forest.jpg',
  '/images/philosopher/retro_storybook_library.jpg',
  '/images/philosopher/retro_nature_thinker.jpg',
  '/images/personas/developer.webp',
];

const localGalleryImages = [
  '/images/philosopher/retro_storybook_hills.jpg',
  '/images/philosopher/retro_storybook_forest.jpg',
  '/images/philosopher/retro_nature_thinker.jpg',
  '/images/philosopher/retro_storybook_library.jpg',
];

const HobbyIcon = ({ icon }) => {
  if (icon === 'local_cafe') return <Coffee className="w-5 h-5" strokeWidth={1.75} />;
  if (icon === 'directions_bike') return <Bike className="w-5 h-5" strokeWidth={1.75} />;
  if (icon === 'auto_stories') return <BookOpen className="w-5 h-5" strokeWidth={1.75} />;
  return <Mountain className="w-5 h-5" strokeWidth={1.75} />;
};

const FriendHome = ({ persona }) => {
  const [data, setData] = useState(persona || {});
  const [selectedStory, setSelectedStory] = useState(null);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sending, setSending] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/api/personas`, { signal: controller.signal })
      .then((res) => res.json())
      .then((list) => {
        if (Array.isArray(list)) {
          const found = list.find((p) => p.personaId === 'friend' || p.id === 'friend');
          if (found) setData((prev) => ({ ...prev, ...found }));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const tracks = Array.isArray(data.audioTracks) ? data.audioTracks : [];
  const timeline = Array.isArray(data.timeline) ? data.timeline : [];
  const gallery = Array.isArray(data.gallery) ? data.gallery : [];
  const hobbies = Array.isArray(data.hobbies) ? data.hobbies : [];
  const activeTrack = tracks[activeTrackIndex] || null;

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleSayHi = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const message = form.message.value.trim();
    if (!name || !message) {
      Swal.fire({ icon: 'warning', title: 'Missing fields', text: 'Please add your name and a short message.', confirmButtonColor: '#B45309' });
      return;
    }
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: form.email.value.trim() || IDENTITY.email, message, to_name: IDENTITY.shortName },
        EMAILJS_PUBLIC_KEY
      );
      Swal.fire({ icon: 'success', title: 'Note sent', text: 'Thanks for saying hi — talk soon over tea.', confirmButtonColor: '#B45309' });
      form.reset();
    } catch {
      Swal.fire({ icon: 'error', title: 'Could not send', text: `You can email me at ${IDENTITY.email}.`, confirmButtonColor: '#B45309' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F2EC] transition-colors duration-200">
      <div className="site-container py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-24">
        {/* Hero */}
        <section id="greeting" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-medium text-[#B45309] dark:text-amber-400 mb-2">
              Friend · Life Beyond Work
            </p>
            <h1 className="heading-hero">Life beyond the screen.</h1>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#57534E] dark:text-stone-300 leading-[1.75] max-w-[56ch]">
              {data.about}
            </p>

            {data.voiceNote?.transcript && (
              <div className="mt-8 rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] p-6 max-w-xl shadow-soft">
                <div className="flex items-center justify-between gap-2 text-[13px] mb-2">
                  <span className="font-semibold text-[#B45309] dark:text-amber-400">
                    Voice greeting · {data.voiceNote.duration || '0:45'}
                  </span>
                  <span className="text-[#78716C] dark:text-stone-400">{data.voiceNote.timestamp}</span>
                </div>
                <p className="text-[15px] text-[#292524] dark:text-stone-200 leading-[1.7]">
                  &ldquo;{data.voiceNote.transcript}&rdquo;
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#EAE3D7] dark:border-white/10 shadow-card bg-[#EFE8DC] dark:bg-[#23201C]">
              <img
                src="/images/personas/friend.webp"
                alt="Green hills and outdoor trail"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Everyday Rituals */}
        {hobbies.length > 0 && (
          <section id="vibe-check" className="scroll-mt-24 pt-12 border-t border-[#EAE3D7] dark:border-white/10">
            <h2 className="heading-section mb-8">What keeps me grounded.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {hobbies.map((hobby) => (
                <div
                  key={hobby.name}
                  className="rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] p-6"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FBF3EC] dark:bg-amber-950/50 text-[#B45309] dark:text-amber-300 mb-4">
                    <HobbyIcon icon={hobby.icon} />
                  </span>
                  <h3 className="font-heading text-[17px] font-semibold leading-snug">{hobby.name}</h3>
                  <p className="text-[13px] font-medium text-[#B45309] dark:text-amber-400 mt-1">{hobby.stat}</p>
                  <p className="text-[14px] text-[#57534E] dark:text-stone-300 mt-2 leading-relaxed">{hobby.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Stories */}
        {timeline.length > 0 && (
          <section id="chapters" className="scroll-mt-24 pt-12 border-t border-[#EAE3D7] dark:border-white/10">
            <h2 className="heading-section mb-8">Stories along the way.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {timeline.map((item, idx) => (
                <article
                  key={`${item.title}-${idx}`}
                  className="group rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] overflow-hidden flex flex-col hover:shadow-card transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EFE8DC] dark:bg-[#23201C]">
                    <img
                      src={localChapterImages[idx % localChapterImages.length]}
                      alt={item.title}
                      loading="eager"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[13px] font-medium text-[#B45309] dark:text-amber-400">
                      {item.year} · {item.tag}
                    </p>
                    <h3 className="heading-card mt-1">{item.title}</h3>
                    <p className="text-[15px] text-[#57534E] dark:text-stone-300 mt-2 leading-[1.65]">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedStory(item)}
                      className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#B45309] dark:text-amber-400"
                    >
                      <span>Read story</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Audio Notes */}
        {activeTrack && (
          <section id="audio-rack" className="scroll-mt-24 pt-12 border-t border-[#EAE3D7] dark:border-white/10">
            <h2 className="heading-section mb-6">Recorded notes.</h2>
            <div className="rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] p-6 sm:p-8 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EAE3D7] dark:border-white/10">
                <div>
                  <p className="text-[13px] font-medium text-[#B45309] dark:text-amber-400">
                    {activeTrack.category} · {activeTrack.duration}
                  </p>
                  <h3 className="heading-card mt-0.5">{activeTrack.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-[14px] font-medium shrink-0 transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </div>
              {activeTrack.url && (
                <audio ref={audioRef} src={resolveAudioUrl(activeTrack.url)} onEnded={() => setIsPlaying(false)} preload="none" />
              )}
              {activeTrack.transcript && (
                <p className="mt-4 text-[15px] text-[#57534E] dark:text-stone-300 leading-relaxed max-w-[65ch]">
                  {activeTrack.transcript}
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {tracks.map((track, idx) => (
                  <button
                    key={track.id || idx}
                    type="button"
                    onClick={() => { setActiveTrackIndex(idx); setIsPlaying(false); }}
                    className={`min-h-[38px] px-3.5 rounded-full text-[13px] font-medium border transition-colors ${
                      idx === activeTrackIndex
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'border-[#EAE3D7] dark:border-white/15 hover:border-[#B45309]/60'
                    }`}
                  >
                    {idx + 1}. {track.title.split('//')[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Photos */}
        {gallery.length > 0 && (
          <section id="gallery" className="scroll-mt-24 pt-12 border-t border-[#EAE3D7] dark:border-white/10">
            <h2 className="heading-section mb-8">Photo journal.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {gallery.map((photo, idx) => (
                <figure key={`${photo.caption}-${idx}`} className="rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] overflow-hidden">
                  <div className="aspect-square overflow-hidden bg-[#EFE8DC] dark:bg-[#23201C]">
                    <img
                      src={localGalleryImages[idx % localGalleryImages.length]}
                      alt={photo.caption}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-[12px] font-semibold text-[#B45309] dark:text-amber-400">{photo.sticker}</p>
                    <p className="text-[13px] text-[#57534E] dark:text-stone-300 mt-0.5">{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Say Hi */}
        <section id="contact-box" className="scroll-mt-24 pt-12 border-t border-[#EAE3D7] dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="heading-section">Let&rsquo;s grab tea sometime.</h2>
              <p className="mt-3 text-[15px] text-[#57534E] dark:text-stone-300 leading-relaxed">
                Always glad to chat about books, cycling routes, travel stories, or life beyond the
                keyboard.
              </p>
              <a href={`mailto:${IDENTITY.email}`} className="inline-block mt-4 text-[15px] font-medium text-[#B45309] dark:text-amber-400 underline underline-offset-4">
                {IDENTITY.email}
              </a>
            </div>
            <form onSubmit={handleSayHi} className="lg:col-span-7 rounded-2xl border border-[#EAE3D7] dark:border-white/12 bg-white dark:bg-[#1E1C1A] p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" type="text" required placeholder="Your name" className="min-h-[44px] px-3.5 rounded-xl text-[15px] border border-[#EAE3D7] dark:border-white/15 bg-[#FAF7F2] dark:bg-[#141312] focus:border-[#B45309] focus:outline-none" />
                <input name="email" type="email" placeholder="Your email (optional)" className="min-h-[44px] px-3.5 rounded-xl text-[15px] border border-[#EAE3D7] dark:border-white/15 bg-[#FAF7F2] dark:bg-[#141312] focus:border-[#B45309] focus:outline-none" />
              </div>
              <textarea name="message" rows={4} required placeholder="Write a note..." className="w-full p-3.5 rounded-xl text-[15px] border border-[#EAE3D7] dark:border-white/15 bg-[#FAF7F2] dark:bg-[#141312] focus:border-[#B45309] focus:outline-none" />
              <button type="submit" disabled={sending} className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-[15px] font-medium disabled:opacity-60 transition-colors">
                {sending ? 'Sending…' : 'Send note'}
              </button>
            </form>
          </div>
        </section>

        <footer className="pt-8 border-t border-[#EAE3D7] dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#78716C] dark:text-stone-400">
          <p>© {new Date().getFullYear()} {IDENTITY.fullName}</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/" className="hover:text-[#1C1917] dark:hover:text-white">Home</Link>
            <Link to="/developer" className="hover:text-[#1C1917] dark:hover:text-white">Developer</Link>
            <Link to="/writer" className="hover:text-[#1C1917] dark:hover:text-white">Writer</Link>
            <Link to="/philosopher" className="hover:text-[#1C1917] dark:hover:text-white">Deep Thinker</Link>
          </div>
        </footer>
      </div>

      {/* Story Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={selectedStory.title}>
          <button type="button" aria-label="Close story" onClick={() => setSelectedStory(null)} className="absolute inset-0 bg-black/50 backdrop-blur-xs" />
          <div className="relative z-10 max-w-xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-[#FAF7F2] dark:bg-[#1E1C1A] border border-[#EAE3D7] dark:border-white/15 p-6 sm:p-8 shadow-2xl">
            <button type="button" onClick={() => setSelectedStory(null)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full inline-flex items-center justify-center border border-[#EAE3D7] dark:border-white/20">
              <X className="w-4 h-4" />
            </button>
            <p className="text-[13px] font-medium text-[#B45309] dark:text-amber-400">{selectedStory.year} · {selectedStory.location}</p>
            <h3 className="heading-card text-[24px] mt-1 mb-4 pr-10">{selectedStory.title}</h3>
            <div className="space-y-4 text-[15px] leading-[1.8] text-[#44403C] dark:text-stone-200 whitespace-pre-line">
              {selectedStory.story || selectedStory.description}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FriendHome;
