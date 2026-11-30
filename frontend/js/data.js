/* ==========================================================================
   Roomify – LocalStorage State & Curated Design Dataset
   ========================================================================== */

const ROOMIFY_STORAGE_KEY = 'roomify_atelier_store_v1';
const ROOMIFY_SESSION_KEY = 'roomify_atelier_session_v1';

const DEFAULT_DATA = {
  wallColors: [
    { id: 'alabaster', name: 'Warm Alabaster', hex: '#F6F1E9', opacity: 0.22 },
    { id: 'sand-dune', name: 'Sandstone Cream', hex: '#E8D8C3', opacity: 0.36 },
    { id: 'oatmeal', name: 'Oatmeal Linen', hex: '#D8C7B2', opacity: 0.42 },
    { id: 'greige', name: 'Architectural Greige', hex: '#B9B0A6', opacity: 0.44 },
    { id: 'sage-clay', name: 'Muted Sage Clay', hex: '#B3BAAC', opacity: 0.45 },
    { id: 'terracotta', name: 'Terracotta Suede', hex: '#B87D64', opacity: 0.44 },
    { id: 'espresso', name: 'Smoked Espresso', hex: '#5C4638', opacity: 0.50 },
    { id: 'obsidian', name: 'Obsidian Slate', hex: '#2D3033', opacity: 0.52 }
  ],

  flooringStyles: [
    {
      id: 'white-oak',
      name: 'European White Oak',
      finish: 'Matte Satin Plank',
      swatchCss: 'linear-gradient(90deg, #D5B895 0%, #C7A782 48%, #DEC3A2 50%, #CCA982 100%)',
      overlayCss: 'repeating-linear-gradient(90deg, rgba(213,184,149,0.72) 0px, rgba(199,167,130,0.75) 56px, rgba(168,134,96,0.82) 58px)'
    },
    {
      id: 'walnut',
      name: 'Smoked Walnut',
      finish: 'Brushed Hardwood',
      swatchCss: 'linear-gradient(90deg, #6E4F3A 0%, #593E2C 50%, #785741 100%)',
      overlayCss: 'repeating-linear-gradient(90deg, rgba(94,65,46,0.78) 0px, rgba(76,51,35,0.82) 64px, rgba(45,28,18,0.88) 66px)'
    },
    {
      id: 'calacatta',
      name: 'Calacatta Marble',
      finish: 'Honed Veined Stone',
      swatchCss: 'linear-gradient(135deg, #F5F2ED 0%, #DFD9D0 48%, #F8F6F2 100%)',
      overlayCss: 'linear-gradient(125deg, rgba(247,244,239,0.82) 0%, rgba(214,207,198,0.78) 45%, rgba(248,246,242,0.84) 75%, rgba(196,187,176,0.76) 100%)'
    },
    {
      id: 'herringbone',
      name: 'Herringbone Parquet',
      finish: 'French Chateau Oak',
      swatchCss: 'repeating-linear-gradient(45deg, #B99268 0 10px, #A37B52 10px 20px)',
      overlayCss: 'repeating-linear-gradient(45deg, rgba(185,146,104,0.76) 0 18px, rgba(154,116,78,0.8) 18px 36px)'
    },
    {
      id: 'travertine',
      name: 'Roman Travertine',
      finish: 'Natural Matte Tile',
      swatchCss: 'linear-gradient(180deg, #E2D5C1 0%, #D4C3AA 100%)',
      overlayCss: 'repeating-linear-gradient(0deg, rgba(226,213,193,0.76) 0px, rgba(212,195,170,0.78) 44px, rgba(176,158,132,0.8) 46px)'
    },
    {
      id: 'terrazzo',
      name: 'Venetian Terrazzo',
      finish: 'Mineral Aggregate',
      swatchCss: 'radial-gradient(circle at 20% 30%, #8B6B4A 2px, transparent 3px), radial-gradient(circle at 70% 60%, #4A3525 2px, transparent 3px), #ECE5DA',
      overlayCss: 'radial-gradient(circle at 22% 40%, rgba(139,107,74,0.5) 2px, transparent 4px), radial-gradient(circle at 65% 55%, rgba(74,53,37,0.5) 2px, transparent 4px), rgba(236,229,218,0.78)'
    }
  ],

  lightingStyles: [
    {
      id: 'daylight',
      name: 'Natural Daylight',
      kelvin: '5000K Crisp Sunlit',
      fixture: 'Architectural Skylight Wash',
      filterCss: 'brightness(1.06) contrast(1.02) saturate(1.02)',
      overlayCss: 'radial-gradient(circle at 75% 20%, rgba(255,253,245,0.22) 0%, rgba(255,255,255,0) 65%)'
    },
    {
      id: 'warm-chandelier',
      name: 'Warm Chandelier Glow',
      kelvin: '2700K Golden Atelier',
      fixture: 'Sculpted Brass Chandelier',
      filterCss: 'brightness(0.98) sepia(0.14) saturate(1.08)',
      overlayCss: 'radial-gradient(circle at 50% 18%, rgba(255,212,140,0.36) 0%, rgba(196,138,68,0.14) 48%, rgba(21,16,12,0.28) 100%)'
    },
    {
      id: 'pendant-golden',
      name: 'Amber Pendant Mood',
      kelvin: '3000K Soft Evening',
      fixture: 'Alabaster Dome Pendant',
      filterCss: 'brightness(0.94) sepia(0.18) contrast(1.06)',
      overlayCss: 'radial-gradient(circle at 50% 25%, rgba(255,194,112,0.34) 0%, rgba(28,20,14,0.34) 85%)'
    },
    {
      id: 'cove-led',
      name: 'Ambient LED Cove',
      kelvin: '3500K Recessed Halo',
      fixture: 'Minimalist Perimeter Cove',
      filterCss: 'brightness(1.02) contrast(1.04)',
      overlayCss: 'linear-gradient(180deg, rgba(255,242,216,0.28) 0%, rgba(255,255,255,0) 42%, rgba(21,19,17,0.15) 100%)'
    },
    {
      id: 'dramatic-spot',
      name: 'Gallery Accent Spots',
      kelvin: '2400K Evening Lounge',
      fixture: 'Recessed Architectural Spots',
      filterCss: 'brightness(0.88) contrast(1.12) saturate(1.05)',
      overlayCss: 'radial-gradient(circle at 50% 42%, rgba(255,220,165,0.16) 0%, rgba(15,12,10,0.48) 85%)'
    }
  ],

  themes: [
    {
      id: 'Luxury',
      name: 'Warm Luxury',
      tagline: 'Travertine tones, brushed brass & soft chandelier warmth',
      wallColor: 'sand-dune',
      flooring: 'calacatta',
      lighting: 'warm-chandelier'
    },
    {
      id: 'Minimalist',
      name: 'Minimalist Calm',
      tagline: 'Pure alabaster walls, natural oak & crisp daylight',
      wallColor: 'alabaster',
      flooring: 'white-oak',
      lighting: 'daylight'
    },
    {
      id: 'Modern',
      name: 'Modern Organic',
      tagline: 'Oatmeal plaster, herringbone wood & ambient cove glow',
      wallColor: 'oatmeal',
      flooring: 'herringbone',
      lighting: 'cove-led'
    },
    {
      id: 'Scandinavian',
      name: 'Scandinavian Light',
      tagline: 'Nordic white oak, sage clay accents & sunlit clarity',
      wallColor: 'sage-clay',
      flooring: 'white-oak',
      lighting: 'daylight'
    },
    {
      id: 'Traditional',
      name: 'Classic Heritage',
      tagline: 'Rich smoked walnut, tailored cream & amber pendant glow',
      wallColor: 'terracotta',
      flooring: 'walnut',
      lighting: 'pendant-golden'
    },
    {
      id: 'Contemporary',
      name: 'Contemporary Noir',
      tagline: 'Obsidian contrast, terrazzo stone & gallery spot drama',
      wallColor: 'obsidian',
      flooring: 'terrazzo',
      lighting: 'dramatic-spot'
    }
  ],

  roomCategories: [
    {
      id: 'living-room',
      name: 'Living Room',
      slug: 'Living Room',
      subtitle: 'Social sanctuaries anchored by sculptural seating and layered light.',
      dimensions: '22 × 18 ft · High Ceiling',
      designCount: 42,
      image: 'https://images.unsplash.com/photo-1617806372549-3b1097c6d7e2?auto=format&fit=crop&w=1200&q=85',
      studioBaseImage: 'https://images.unsplash.com/photo-1616046386594-c152babc9e15?auto=format&fit=crop&w=1400&q=85',
      defaultWall: 'sand-dune',
      defaultFloor: 'white-oak',
      defaultLighting: 'warm-chandelier'
    },
    {
      id: 'bedroom',
      name: 'Bedroom',
      slug: 'Bedroom',
      subtitle: 'Restful retreats with upholstered silhouettes and serene palettes.',
      dimensions: '16 × 14 ft · Master Suite',
      designCount: 34,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiZWRyb29tX2hvbWVfbHV4dXJ5XzE1OTcxMDMtaW1hZ2Uta3ljaTZ4enkuanBn.jpg',
      studioBaseImage: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJob3RlbF9ndWVzdF9yb29tX25ldy1pbWFnZS1reWJkZ20yNC5qcGc.jpg',
      defaultWall: 'oatmeal',
      defaultFloor: 'herringbone',
      defaultLighting: 'pendant-golden'
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      slug: 'Kitchen',
      subtitle: 'Monolithic stone islands, warm timber joinery, and brass hardware.',
      dimensions: '18 × 15 ft · Open Island',
      designCount: 28,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMDY3MjMyLWltYWdlLWt3dnk2OGI1LmpwZw.jpg',
      studioBaseImage: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTI3NDc2NS1pbWFnZS1rd3Z3NXJ4dy5qcGc.jpg',
      defaultWall: 'alabaster',
      defaultFloor: 'calacatta',
      defaultLighting: 'daylight'
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      slug: 'Bathroom',
      subtitle: 'Spa-grade travertine, freestanding soaking forms, and ambient glow.',
      dimensions: '12 × 10 ft · Spa Wetroom',
      designCount: 21,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTUwODU5MjIxMC1pbWFnZS1reWJlbjczbS5qcGc.jpg',
      studioBaseImage: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTY3MDM4MTUwNi1pbWFnZS1reWJlbjl4bi5qcGc.jpg',
      defaultWall: 'greige',
      defaultFloor: 'travertine',
      defaultLighting: 'cove-led'
    },
    {
      id: 'office-room',
      name: 'Office Room',
      slug: 'Office Room',
      subtitle: 'Focused executive studies combining walnut desks and calm acoustics.',
      dimensions: '14 × 12 ft · Private Study',
      designCount: 19,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvbnMxNjg2MC1pbWFnZS1rd3Z3b2txbi5qcGc.jpg',
      studioBaseImage: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4NzIyMjE4LWltYWdlLWt3dnhpdzd6LmpwZw.jpg',
      defaultWall: 'espresso',
      defaultFloor: 'walnut',
      defaultLighting: 'dramatic-spot'
    },
    {
      id: 'dining-room',
      name: 'Dining Room',
      slug: 'Dining Room',
      subtitle: 'Convivial gathering rooms centered around statement tables & pendants.',
      dimensions: '18 × 14 ft · Formal Hosting',
      designCount: 25,
      image: 'https://images.unsplash.com/photo-1723627390002-e6cf868e631c?auto=format&fit=crop&w=1200&q=85',
      studioBaseImage: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZybGl2aW5nX3Jvb21fcmVhbF9lc3RhdGVfMC1pbWFnZS1reWJkYWpueC5qcGc.jpg',
      defaultWall: 'sand-dune',
      defaultFloor: 'herringbone',
      defaultLighting: 'warm-chandelier'
    }
  ],

  furniture: [
    {
      id: 'furn-sofa-1',
      name: 'Boucle Cloud Sectional',
      category: 'Sofas',
      material: 'Ivory French Boucle & Oak',
      price: 3450,
      dimensions: '108" W × 40" D',
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxNTcxNC1pbWFnZS1rd3lzZHFlay5qcGc.jpg'
    },
    {
      id: 'furn-sofa-2',
      name: 'Annibale Colombo Sofa',
      category: 'Sofas',
      material: 'Velvet Tufted Espresso',
      price: 2499,
      dimensions: '92" W × 37" D',
      image: 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp'
    },
    {
      id: 'furn-sofa-3',
      name: 'Palazzo Linen Lounge Sofa',
      category: 'Sofas',
      material: 'Belgian Flax Linen',
      price: 2890,
      dimensions: '96" W × 38" D',
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHUyMzMzNzYyLWltYWdlLWt3eXJwNnV4LmpwZw.jpg'
    },
    {
      id: 'furn-bed-1',
      name: 'Annibale Canopy King Bed',
      category: 'Beds',
      material: 'Carved Walnut & Linen',
      price: 1899,
      dimensions: '80" W × 86" L',
      image: 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp'
    },
    {
      id: 'furn-bed-2',
      name: 'Siena Upholstered Platform',
      category: 'Beds',
      material: 'Oatmeal Cashmere Blend',
      price: 2240,
      dimensions: '78" W × 85" L',
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZyaG90ZWxfZ3Vlc3Rfcm9vbV9uZXdfMy1pbWFnZS1reWJiYW1uaC5qcGc.jpg'
    },
    {
      id: 'furn-bed-3',
      name: 'Nordic Low Timber Bed',
      category: 'Beds',
      material: 'Solid White Ash',
      price: 1680,
      dimensions: '76" W × 84" L',
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMTc2ODQ4LWltYWdlLWt3dnkxb3V0LmpwZw.jpg'
    },
    {
      id: 'furn-table-1',
      name: 'Travertine Plinth Coffee Table',
      category: 'Tables',
      material: 'Honed Italian Travertine',
      price: 1380,
      dimensions: '54" L × 30" W',
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjAyODAzLWltYWdlLWt3eXF6YWtnLmpwZw.jpg'
    },
    {
      id: 'furn-table-2',
      name: 'Artisan Walnut Dining Table',
      category: 'Tables',
      material: 'Kiln-Dried American Walnut',
      price: 2650,
      dimensions: '84" L × 40" W',
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L25zMTMyMDAtaW1hZ2Uta3d2eWN0eGguanBn.jpg'
    },
    {
      id: 'furn-table-3',
      name: 'African Cherry Side Table',
      category: 'Tables',
      material: 'Solid Cherry & Brass Pull',
      price: 420,
      dimensions: '22" W × 18" D',
      image: 'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp'
    },
    {
      id: 'furn-chair-1',
      name: 'Cognac Saddle Lounge Chair',
      category: 'Chairs',
      material: 'Full-Grain Leather & Ash',
      price: 1190,
      dimensions: '31" W × 33" D',
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvLWEwMTAtbWFya3Vzcy0wMDU1LmpwZw.jpg'
    },
    {
      id: 'furn-chair-2',
      name: 'Saarinen Sculpted Executive Chair',
      category: 'Chairs',
      material: 'Wool Boucle & Polished Steel',
      price: 680,
      dimensions: '26" W × 25" D',
      image: 'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp'
    },
    {
      id: 'furn-chair-3',
      name: 'Atelier Velvet Accent Chair',
      category: 'Chairs',
      material: 'Champagne Velvet & Bronze',
      price: 940,
      dimensions: '29" W × 31" D',
      image: 'https://images.unsplash.com/photo-1716078182561-2cbfef82bc51?auto=format&fit=crop&w=900&q=85'
    }
  ],

  designs: [
    {
      id: 'des-1',
      title: 'The Travertine & Linen Sanctuary',
      category: 'Luxury',
      room: 'Living Room',
      designer: 'Sienna Moreau',
      area: '420 sq ft',
      budget: 14800,
      wallColor: 'sand-dune',
      flooring: 'calacatta',
      lighting: 'warm-chandelier',
      featured: true,
      image: 'https://images.unsplash.com/photo-1688912741262-3722700fd39c?auto=format&fit=crop&w=1200&q=85',
      description: 'Layered cream linen upholstery meets honed stone planes and subtle brass fixtures for effortless Parisian calm.'
    },
    {
      id: 'des-2',
      title: 'Kyoto Minimalist Residence',
      category: 'Minimalist',
      room: 'Living Room',
      designer: 'Kenji Takahashi',
      area: '360 sq ft',
      budget: 11200,
      wallColor: 'alabaster',
      flooring: 'white-oak',
      lighting: 'daylight',
      featured: true,
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2lzMTU3OTAtaW1hZ2Uta3d2eWdzeWYuanBn.jpg',
      description: 'Sun-washed architectural plaster paired with low-profile timber seating and uncluttered sightlines.'
    },
    {
      id: 'des-3',
      title: 'Copenhagen Nordic Loft',
      category: 'Scandinavian',
      room: 'Living Room',
      designer: 'Freja Lindqvist',
      area: '390 sq ft',
      budget: 9800,
      wallColor: 'sage-clay',
      flooring: 'white-oak',
      lighting: 'daylight',
      featured: true,
      image: 'https://images.unsplash.com/photo-1725102640977-8fb6c587db5f?auto=format&fit=crop&w=1200&q=85',
      description: 'Tactile Nordic weaves, white-oiled oak planks, and abundant natural daylight in an open-plan loft.'
    },
    {
      id: 'des-4',
      title: 'Noir & Bronze Cocktail Lounge',
      category: 'Contemporary',
      room: 'Living Room',
      designer: 'Julian Vance',
      area: '440 sq ft',
      budget: 18500,
      wallColor: 'obsidian',
      flooring: 'walnut',
      lighting: 'dramatic-spot',
      featured: false,
      image: 'https://images.unsplash.com/photo-1656345129661-53a0177189ce?auto=format&fit=crop&w=1200&q=85',
      description: 'Moody evening sophistication anchored by smoked walnut millwork and warm gallery spotlights.'
    },
    {
      id: 'des-5',
      title: 'Oatmeal Cashmere Master Suite',
      category: 'Luxury',
      room: 'Bedroom',
      designer: 'Sienna Moreau',
      area: '310 sq ft',
      budget: 12400,
      wallColor: 'oatmeal',
      flooring: 'herringbone',
      lighting: 'pendant-golden',
      featured: true,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiZWRyb29tX2hvbWVfbHV4dXJ5XzE1OTcxMDMtaW1hZ2Uta3ljaTZ4enkuanBn.jpg',
      description: 'Hotel-inspired layered drapery, tailored headboard upholstery, and amber bedside pendant lighting.'
    },
    {
      id: 'des-6',
      title: 'Monolith Marble Chef Kitchen',
      category: 'Modern',
      room: 'Kitchen',
      designer: 'Elena Rostova',
      area: '340 sq ft',
      budget: 24500,
      wallColor: 'alabaster',
      flooring: 'calacatta',
      lighting: 'cove-led',
      featured: true,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg2MzMxNDUtaW1hZ2Uta3d2eGwycGMuanBn.jpg',
      description: 'Integrated handleless cabinetry with sculpted marble waterfall islands and recessed perimeter LED coves.'
    },
    {
      id: 'des-7',
      title: 'Roman Travertine Spa Bath',
      category: 'Minimalist',
      room: 'Bathroom',
      designer: 'Marco Bellini',
      area: '185 sq ft',
      budget: 16200,
      wallColor: 'greige',
      flooring: 'travertine',
      lighting: 'cove-led',
      featured: false,
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2ZsMTk3MDE0MzAzNjEtaW1hZ2Uta3liZW44ZmYuanBn.jpg',
      description: 'Tranquil stone surfaces, floating oak vanities, and soft indirect mirror illumination.'
    },
    {
      id: 'des-8',
      title: 'Heritage Walnut Study',
      category: 'Traditional',
      room: 'Office Room',
      designer: 'Arthur Pendelton',
      area: '230 sq ft',
      budget: 10900,
      wallColor: 'espresso',
      flooring: 'walnut',
      lighting: 'pendant-golden',
      featured: false,
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL25zMjA1ODItaW1hZ2Uta3d2d24zb2suanBn.jpg',
      description: 'Classic library paneling in warm espresso complemented by saddle leather seating and brass task lamps.'
    },
    {
      id: 'des-9',
      title: 'Atelier Solarium Dining',
      category: 'Modern',
      room: 'Dining Room',
      designer: 'Freja Lindqvist',
      area: '295 sq ft',
      budget: 13600,
      wallColor: 'sand-dune',
      flooring: 'herringbone',
      lighting: 'warm-chandelier',
      featured: true,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmw0MDU4NzM1Mzc3NC1pbWFnZS1reWJlaW1ydC5qcGc.jpg',
      description: 'An inviting architectural dining room centered on solid oak joinery and sculptural ceiling illumination.'
    },
    {
      id: 'des-10',
      title: 'Parisian Moulding Parlor',
      category: 'Traditional',
      room: 'Living Room',
      designer: 'Sienna Moreau',
      area: '410 sq ft',
      budget: 19200,
      wallColor: 'oatmeal',
      flooring: 'herringbone',
      lighting: 'warm-chandelier',
      featured: false,
      image: 'https://images.unsplash.com/photo-1515263371158-a88d415ae686?auto=format&fit=crop&w=1200&q=85',
      description: 'Timeless wall wainscoting, antique-inspired crystal chandelier lighting, and tailored cream seating.'
    },
    {
      id: 'des-11',
      title: 'Nordic Timber Quiet Bedroom',
      category: 'Scandinavian',
      room: 'Bedroom',
      designer: 'Freja Lindqvist',
      area: '260 sq ft',
      budget: 8900,
      wallColor: 'alabaster',
      flooring: 'white-oak',
      lighting: 'daylight',
      featured: false,
      image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4MTE3ODkyNi1pbWFnZS1rd3Z5MGVybi5qcGc.jpg',
      description: 'Crisp organic cotton bedding, pale timber frames, and soothing morning brightness.'
    },
    {
      id: 'des-12',
      title: 'Architectural Terrazzo Studio',
      category: 'Contemporary',
      room: 'Office Room',
      designer: 'Julian Vance',
      area: '245 sq ft',
      budget: 11800,
      wallColor: 'greige',
      flooring: 'terrazzo',
      lighting: 'cove-led',
      featured: false,
      image: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcGc1NTg3LWltYWdlLWt3dnlicmVuLmpwZw.jpg',
      description: 'Crisp modern workdesk configuration with acoustic wall panels and refined terrazzo flooring.'
    }
  ],

  users: [
    {
      id: 'user-claire',
      name: 'Claire Laurent',
      email: 'claire@roomify.design',
      password: 'Claire@123',
      role: 'user',
      location: 'San Francisco, CA',
      preferredStyle: 'Warm Luxury',
      bio: 'Residential collector curating serene beige, limestone, and oak interiors.',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      joinedAt: '2026-02-14'
    },
    {
      id: 'user-admin',
      name: 'Marcus Sterling',
      email: 'admin@roomify.design',
      password: 'Admin@123',
      role: 'admin',
      location: 'New York, NY',
      preferredStyle: 'Contemporary',
      bio: 'Creative Director & Platform Administrator at Roomify Atelier.',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      joinedAt: '2025-11-01'
    },
    {
      id: 'user-amara',
      name: 'Amara Okafor',
      email: 'amara@studio.co',
      password: 'User@123',
      role: 'user',
      location: 'London, UK',
      preferredStyle: 'Minimalist',
      bio: 'Architectural stylist specializing in warm minimalism.',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      joinedAt: '2026-04-19'
    }
  ],

  savedDesigns: [
    {
      id: 'saved-101',
      userId: 'user-claire',
      name: 'Sunlit Travertine Living Room',
      roomId: 'living-room',
      roomName: 'Living Room',
      theme: 'Luxury',
      wallColor: 'sand-dune',
      flooring: 'calacatta',
      lighting: 'warm-chandelier',
      furnitureIds: ['furn-sofa-1', 'furn-table-1', 'furn-chair-1'],
      notes: 'Paired ivory boucle sectional with honed travertine plinth and brass glow.',
      previewImage: 'https://images.unsplash.com/photo-1616046386594-c152babc9e15?auto=format&fit=crop&w=1200&q=85',
      totalEstimate: 6020,
      updatedAt: '2026-11-18'
    },
    {
      id: 'saved-102',
      userId: 'user-claire',
      name: 'Oatmeal Master Suite',
      roomId: 'bedroom',
      roomName: 'Bedroom',
      theme: 'Modern',
      wallColor: 'oatmeal',
      flooring: 'herringbone',
      lighting: 'pendant-golden',
      furnitureIds: ['furn-bed-2', 'furn-table-3'],
      notes: 'Soft cashmere platform bed with African cherry bedside accents.',
      previewImage: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJob3RlbF9ndWVzdF9yb29tX25ldy1pbWFnZS1reWJkZ20yNC5qcGc.jpg',
      totalEstimate: 2660,
      updatedAt: '2026-11-24'
    }
  ],

  enquiries: [
    {
      id: 'enq-1',
      name: 'Evelyn Hart',
      email: 'evelyn.hart@ateliermail.com',
      subject: 'Penthouse Living Room Styling',
      message: 'Looking to pair European oak floors with bespoke boucle sofas for a 500 sq ft salon.',
      status: 'New',
      createdAt: '2026-11-28'
    },
    {
      id: 'enq-2',
      name: 'Daniel Vance',
      email: 'dvance@architects.io',
      subject: 'Kitchen Marble Finish Sample',
      message: 'Can our studio request Calacatta vs Travertine specifications from your catalog?',
      status: 'In Review',
      createdAt: '2026-11-26'
    },
    {
      id: 'enq-3',
      name: 'Sophia Lind',
      email: 'sophia@nordiclife.se',
      subject: 'Scandinavian Bedroom Lighting',
      message: 'Interested in custom alabaster pendants shown in the Copenhagen Loft series.',
      status: 'Resolved',
      createdAt: '2026-11-21'
    }
  ],

  testimonials: [
    {
      name: 'Victoria Hale',
      role: 'Homeowner · Tribeca Loft',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      quote: 'Roomify transformed how we planned our living room renovation. Testing sandstone walls against Calacatta marble live saved us weeks of guesswork.'
    },
    {
      name: 'Marcus Bell',
      role: 'Principal Architect · Studio Bell',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      quote: 'The Before & After studio slider lets our clients immediately see the warmth a lighting shift and walnut flooring bring to an empty room.'
    },
    {
      name: 'Nadia Patel',
      role: 'Creative Director · Luxe Habitat',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      quote: 'Effortlessly refined. Everything from the curated furniture silhouettes to saving iterations feels like a bespoke digital atelier.'
    }
  ]
};

const RoomifyStore = {
  getStore() {
    try {
      const raw = localStorage.getItem(ROOMIFY_STORAGE_KEY);
      if (!raw) {
        const clone = JSON.parse(JSON.stringify(DEFAULT_DATA));
        localStorage.setItem(ROOMIFY_STORAGE_KEY, JSON.stringify(clone));
        return clone;
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  },

  saveStore(store) {
    localStorage.setItem(ROOMIFY_STORAGE_KEY, JSON.stringify(store));
  },

  resetDemoData() {
    const clone = JSON.parse(JSON.stringify(DEFAULT_DATA));
    this.saveStore(clone);
    return clone;
  },

  // Auth & Users
  getCurrentUser() {
    const uid = localStorage.getItem(ROOMIFY_SESSION_KEY);
    if (!uid) return null;
    const store = this.getStore();
    return store.users.find(u => u.id === uid) || null;
  },

  login(email, password) {
    const store = this.getStore();
    const user = store.users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { ok: false, error: 'Invalid email or password. Try Demo Client or Demo Admin.' };
    localStorage.setItem(ROOMIFY_SESSION_KEY, user.id);
    return { ok: true, user };
  },

  register({ name, email, password, preferredStyle }) {
    const store = this.getStore();
    if (store.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: 'user-' + Date.now(),
      name,
      email,
      password,
      role: 'user',
      location: 'Studio Member',
      preferredStyle: preferredStyle || 'Modern',
      bio: 'Designing curated spaces on Roomify Atelier.',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      joinedAt: new Date().toISOString().slice(0, 10)
    };
    store.users.push(newUser);
    this.saveStore(store);
    localStorage.setItem(ROOMIFY_SESSION_KEY, newUser.id);
    return { ok: true, user: newUser };
  },

  logout() {
    localStorage.removeItem(ROOMIFY_SESSION_KEY);
  },

  updateUserProfile(userId, updates) {
    const store = this.getStore();
    const idx = store.users.findIndex(u => u.id === userId);
    if (idx === -1) return null;
    store.users[idx] = { ...store.users[idx], ...updates };
    this.saveStore(store);
    return store.users[idx];
  },

  // Saved Designs
  getUserDesigns(userId) {
    const store = this.getStore();
    if (!userId) return store.savedDesigns;
    return store.savedDesigns.filter(d => d.userId === userId);
  },

  getDesignById(designId) {
    const store = this.getStore();
    return store.savedDesigns.find(d => d.id === designId) || null;
  },

  saveCustomDesign(design) {
    const store = this.getStore();
    const now = new Date().toISOString().slice(0, 10);
    if (design.id) {
      const idx = store.savedDesigns.findIndex(d => d.id === design.id);
      if (idx !== -1) {
        store.savedDesigns[idx] = { ...store.savedDesigns[idx], ...design, updatedAt: now };
        this.saveStore(store);
        return store.savedDesigns[idx];
      }
    }
    const created = {
      ...design,
      id: 'saved-' + Date.now(),
      updatedAt: now
    };
    store.savedDesigns.unshift(created);
    this.saveStore(store);
    return created;
  },

  deleteSavedDesign(designId) {
    const store = this.getStore();
    store.savedDesigns = store.savedDesigns.filter(d => d.id !== designId);
    this.saveStore(store);
  },

  // Enquiries
  addEnquiry(enquiry) {
    const store = this.getStore();
    const item = {
      id: 'enq-' + Date.now(),
      name: enquiry.name,
      email: enquiry.email,
      subject: enquiry.subject || 'General Design Enquiry',
      message: enquiry.message,
      status: 'New',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    store.enquiries.unshift(item);
    this.saveStore(store);
    return item;
  }
};
