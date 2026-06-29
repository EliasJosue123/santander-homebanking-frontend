import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CreditCard, Wallet, PiggyBank, Send, Smartphone, ShieldCheck,
  TrendingUp, Clock, MapPin, ArrowRight, Lock, BadgePercent, Briefcase, UserPlus,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import PublicHeader from '../components/layout/PublicHeader.jsx'
import PublicFooter from '../components/layout/PublicFooter.jsx'

// Productos destacados (estilo marketero, referencia: portales de banca peruana).
const PRODUCTOS = [
  { icon: PiggyBank, color: '#e2132b', titulo: 'Cuenta de Ahorros', desc: 'Maneja tu dinero sin costo de mantenimiento y gana intereses todos los días.' },
  { icon: Wallet, color: '#00a9a5', titulo: 'Cuenta Sueldo', desc: 'Recibe tu sueldo, retira sin comisiones y accede a beneficios exclusivos.' },
  { icon: BadgePercent, color: '#8e24aa', titulo: 'Crédito de Consumo', desc: 'El efectivo que necesitas con tasas preferenciales y cuotas a tu medida.' },
  { icon: Briefcase, color: '#f7941e', titulo: 'Crédito Microempresa', desc: 'Impulsa tu negocio con financiamiento ágil pensado para emprendedores.' },
  { icon: Send, color: '#4caf50', titulo: 'Transferencias', desc: 'Mueve tu dinero entre tus cuentas al instante, las 24 horas del día.' },
  { icon: CreditCard, color: '#e6398b', titulo: 'Tarjeta de Débito', desc: 'Paga y compra en todo el país, en tiendas y por internet, con total seguridad.' },
]

const BENEFICIOS = [
  { icon: Smartphone, titulo: '100% Digital', desc: 'Abre productos y opera desde tu celular, sin ir a una agencia.' },
  { icon: ShieldCheck, titulo: 'Seguro y protegido', desc: 'Tus operaciones viajan cifradas y bajo supervisión de la SBS.' },
  { icon: Clock, titulo: 'Disponible 24/7', desc: 'Consulta saldos, paga cuotas y transfiere a cualquier hora.' },
  { icon: MapPin, titulo: 'Cobertura nacional', desc: 'Presencia en todo el país, inspirados en la fuerza de los Andes.' },
]

const CAROUSEL_SLIDES = [
  { img: '/carrucel1.jpg', title: 'Apoyamos tu negocio con las mejores tasas', text: 'Financiamiento ágil para emprendedores y empresas en crecimiento.' },
  { img: '/carrucel2.jpg', title: 'Te ayudamos a crecer tus ahorros', text: 'Abre tu cuenta de ahorros sin costo de mantenimiento y logra tus metas.' },
  { img: '/carrucel3.jpg', title: 'La mejor tarjeta para tu día a día', text: 'Paga con seguridad en todos lados y accede a beneficios exclusivos.' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === CAROUSEL_SLIDES.length - 1 ? 0 : prev + 1))
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide(prev => prev === CAROUSEL_SLIDES.length - 1 ? 0 : prev + 1)
  const prevSlide = () => setCurrentSlide(prev => prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1)

  return (
    <div className="lp-page">
      <PublicHeader />

      {/* ===== CAROUSEL HERO ===== */}
      <section className="lp-carousel">
        <div className="lp-carousel-slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <div className="lp-carousel-slide" key={idx}>
              <img src={slide.img} alt={`Slide ${idx + 1}`} />
              <div className="lp-carousel-content">
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
                <div style={{ marginTop: 20 }}>
                  <button className="lp-btn lp-btn-light" onClick={() => navigate('/register')}>
                    <UserPlus size={18} /> Abrir cuenta
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="lp-carousel-btn lp-carousel-prev" onClick={prevSlide}>
          <ChevronLeft size={24} />
        </button>
        <button className="lp-carousel-btn lp-carousel-next" onClick={nextSlide}>
          <ChevronRight size={24} />
        </button>

        <div className="lp-carousel-indicators">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <button 
              key={idx} 
              className={`lp-carousel-dot ${currentSlide === idx ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* ===== ACCESOS RÁPIDOS ===== */}
      <section className="lp-quickbar">
        <button className="lp-quick" onClick={() => navigate('/register')}><Wallet size={20} /> Abrir cuenta</button>
        <button className="lp-quick" onClick={() => navigate('/login')}><BadgePercent size={20} /> Solicitar crédito</button>
        <button className="lp-quick" onClick={() => navigate('/login')}><Send size={20} /> Transferir</button>
        <button className="lp-quick" onClick={() => navigate('/login')}><CreditCard size={20} /> Pagar cuota</button>
      </section>

      {/* ===== PRODUCTOS ===== */}
      <section className="lp-section" id="productos">
        <div className="lp-section-head">
          <h2>Productos para ti</h2>
          <p>Soluciones financieras simples y digitales para cada momento de tu vida.</p>
        </div>
        <div className="lp-products">
          {PRODUCTOS.map((p) => {
            const Icon = p.icon
            return (
              <article className="lp-product" key={p.titulo}>
                <span className="lp-product-icon" style={{ background: `${p.color}1a`, color: p.color }}>
                  <Icon size={26} />
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.desc}</p>
                <button className="lp-product-link" onClick={() => navigate('/register')}>
                  Conócelo <ArrowRight size={15} />
                </button>
              </article>
            )
          })}
        </div>
      </section>

      {/* ===== PROMO ===== */}
      <section className="lp-promo">
        <div className="lp-promo-inner">
          <div>
            <span className="lp-promo-tag"><TrendingUp size={15} /> Producto Digital</span>
            <h2>Solicita tu crédito 100% en línea</h2>
            <p>Sin papeleos ni colas. Pide tu crédito de consumo o microempresa desde tu Banca por Internet y recibe una respuesta en evaluación al instante.</p>
          </div>
          <button className="lp-btn lp-btn-light" onClick={() => navigate('/register')}>
            Solicitar ahora <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ===== BENEFICIOS ===== */}
      <section className="lp-section" id="beneficios">
        <div className="lp-section-head">
          <h2>¿Por qué Banco Santander?</h2>
          <p>Una banca cercana, segura y hecha para el Perú.</p>
        </div>
        <div className="lp-benefits">
          {BENEFICIOS.map((b) => {
            const Icon = b.icon
            return (
              <div className="lp-benefit" key={b.titulo}>
                <span className="lp-benefit-icon"><Icon size={24} /></span>
                <h3>{b.titulo}</h3>
                <p>{b.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
