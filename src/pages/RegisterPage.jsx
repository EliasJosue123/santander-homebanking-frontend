import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Banknote, Building2, Calendar, IdCard, Lock, Mail, Phone, User, UserPlus } from 'lucide-react'
import { useHBAuth } from '../hooks/useHBAuth.js'
import { extractError } from '../utils/format.js'
import Alert from '../components/ui/Alert.jsx'
import Logo from '../components/ui/Logo.jsx'

const initialForm = {
  nombre: '',
  email: '',
  numeroDocumento: '',
  telefono: '',
  fechaNacimiento: '',
  sexo: '',
  estadoCivil: '',
  montoIngreso: '',
  codActividadEconomica: '4711',
  username: '',
  password: '',
  passwordConfirm: '',
  pkagencia: '1',
  pkmoneda: '1',
  initialDeposit: '0',
}

export default function RegisterPage() {
  const { register, isAuthenticated } = useHBAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/inicio', { replace: true })
  }, [isAuthenticated, navigate])

  const setField = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const numeroDocumento = form.numeroDocumento.trim()
    if (!form.nombre.trim()) return setError('Ingresa tu nombre completo.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Ingresa un correo electronico valido.')
    if (!/^\d{8,12}$/.test(numeroDocumento)) return setError('El documento debe tener entre 8 y 12 digitos.')
    if (form.telefono && !/^\d{6,15}$/.test(form.telefono.trim())) return setError('El telefono debe tener entre 6 y 15 digitos.')
    if (!/^[a-zA-Z0-9_]{3,50}$/.test(form.username.trim())) return setError('El usuario debe tener entre 3 y 50 caracteres.')
    if (passwordTooShort(form.password)) return setError('La contrasena debe tener al menos 8 caracteres.')
    if (form.password !== form.passwordConfirm) return setError('Las contrasenas no coinciden.')
    if (!form.pkagencia) return setError('Selecciona una agencia para la cuenta.')
    if (!form.pkmoneda) return setError('Selecciona la moneda de la cuenta.')
    if (Number(form.initialDeposit || 0) < 0) return setError('El deposito inicial no puede ser negativo.')

    setLoading(true)
    try {
      const result = await register({
        ...form,
        nombre: form.nombre.trim(),
        email: form.email.trim(),
        numeroDocumento,
        telefono: form.telefono.trim(),
        username: form.username.trim().toLowerCase(),
      })
      setSuccess(`${result.mensaje || 'Registro exitoso.'} Cuenta creada: ${result.codcuentaahorro}`)
      setForm(initialForm)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError(extractError(err, 'No se pudo completar el registro.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="hb-login-bg">
      <div className="hb-login-card">
        <div className="hb-login-franja" />
        <div className="hb-login-head" style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <Logo size={48} variant="dark" subtitle="BANCA POR INTERNET" />
        </div>
        <p style={{ textAlign: 'center', color: 'var(--hb-muted)', fontSize: 13, margin: '0 0 22px' }}>
          Registra tus datos y abre tu cuenta de ahorro
        </p>

        <Alert tipo="error">{error}</Alert>
        <Alert tipo="success">{success}</Alert>

        <form onSubmit={onSubmit}>
          <Field id="nombre" label="Nombre completo" icon={<User size={18} style={iconStyle} />}>
            <input id="nombre" className="hb-input" style={{ paddingLeft: 40 }} placeholder="Ej. Juan Perez" value={form.nombre} onChange={setField('nombre')} autoFocus required />
          </Field>

          <Field id="email" label="Correo electronico" icon={<Mail size={18} style={iconStyle} />}>
            <input id="email" type="email" className="hb-input" style={{ paddingLeft: 40 }} placeholder="juan@ejemplo.com" value={form.email} onChange={setField('email')} required />
          </Field>

          <Field id="numeroDocumento" label="Documento de identidad" icon={<IdCard size={18} style={iconStyle} />}>
            <input id="numeroDocumento" className="hb-input" style={{ paddingLeft: 40 }} placeholder="12345678" value={form.numeroDocumento} onChange={(e) => setForm((p) => ({ ...p, numeroDocumento: e.target.value.replace(/\D/g, '') }))} required />
          </Field>

          <Field id="telefono" label="Telefono" icon={<Phone size={18} style={iconStyle} />}>
            <input id="telefono" className="hb-input" style={{ paddingLeft: 40 }} placeholder="987654321" value={form.telefono} onChange={(e) => setForm((p) => ({ ...p, telefono: e.target.value.replace(/\D/g, '') }))} />
          </Field>

          <div style={{ display: 'grid', gap: 12, gridTemplateColumns: '1fr 1fr' }}>
            <Field id="fechaNacimiento" label="Fecha nacimiento" icon={<Calendar size={18} style={iconStyle} />}>
              <input id="fechaNacimiento" type="date" className="hb-input" style={{ paddingLeft: 40 }} value={form.fechaNacimiento} onChange={setField('fechaNacimiento')} />
            </Field>
            <Field id="sexo" label="Sexo">
              <select id="sexo" className="hb-input" value={form.sexo} onChange={setField('sexo')}>
                <option value="">Seleccione</option>
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
              </select>
            </Field>
          </div>

          <div style={{ display: 'grid', gap: 12, gridTemplateColumns: '1fr 1fr' }}>
            <Field id="estadoCivil" label="Estado civil">
              <select id="estadoCivil" className="hb-input" value={form.estadoCivil} onChange={setField('estadoCivil')}>
                <option value="">Seleccione</option>
                <option value="S">Soltero/a</option>
                <option value="C">Casado/a</option>
                <option value="V">Viudo/a</option>
                <option value="D">Divorciado/a</option>
              </select>
            </Field>
            <Field id="montoIngreso" label="Ingreso mensual" icon={<Banknote size={18} style={iconStyle} />}>
              <input id="montoIngreso" className="hb-input" style={{ paddingLeft: 40 }} placeholder="0.00" value={form.montoIngreso} onChange={(e) => setForm((p) => ({ ...p, montoIngreso: moneyValue(e.target.value) }))} />
            </Field>
          </div>

          <Field id="codActividadEconomica" label="Actividad economica">
            <select id="codActividadEconomica" className="hb-input" value={form.codActividadEconomica} onChange={setField('codActividadEconomica')}>
              <option value="4711">Comercio minorista</option>
              <option value="6201">Programacion informatica</option>
              <option value="5610">Restaurantes</option>
              <option value="4923">Transporte de carga</option>
              <option value="0111">Agricultura</option>
            </select>
          </Field>

          <Field id="username" label="Nombre de usuario" icon={<User size={18} style={iconStyle} />}>
            <input id="username" className="hb-input" style={{ paddingLeft: 40 }} placeholder="juan123" value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value.toLowerCase() }))} required />
          </Field>

          <Field id="password" label="Clave de Internet" icon={<Lock size={18} style={iconStyle} />}>
            <input id="password" type="password" className="hb-input" style={{ paddingLeft: 40 }} placeholder="********" value={form.password} onChange={setField('password')} required />
          </Field>

          <Field id="passwordConfirm" label="Confirmar clave" icon={<Lock size={18} style={iconStyle} />}>
            <input id="passwordConfirm" type="password" className="hb-input" style={{ paddingLeft: 40 }} placeholder="********" value={form.passwordConfirm} onChange={setField('passwordConfirm')} required />
          </Field>

          <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 6, marginBottom: 12 }}>
            <Field id="pkagencia" label="Agencia" icon={<Building2 size={18} style={iconStyle} />}>
              <input id="pkagencia" className="hb-input" style={{ paddingLeft: 40 }} placeholder="1" value={form.pkagencia} onChange={(e) => setForm((p) => ({ ...p, pkagencia: e.target.value.replace(/\D/g, '') }))} required />
            </Field>
            <Field id="pkmoneda" label="Moneda">
              <select id="pkmoneda" className="hb-input" value={form.pkmoneda} onChange={setField('pkmoneda')} required>
                <option value="1">Soles</option>
                <option value="2">Dolares</option>  
              </select>
            </Field>
            {/* <Field id="initialDeposit" label="Deposito inicial" icon={<Banknote size={18} style={iconStyle} />}> */}
              <input type='hidden' id="initialDeposit" className="hb-input" style={{ paddingLeft: 40 }} placeholder="0.00" value={form.initialDeposit} onChange={(e) => setForm((p) => ({ ...p, initialDeposit: moneyValue(e.target.value) }))} />
            {/* </Field> */}  
          </div>

          <button type="submit" className="hb-btn" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            <UserPlus size={18} />
            {loading ? 'Registrando...' : 'Crear cliente y cuenta'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <p style={{ color: 'var(--hb-muted)', fontSize: 13, marginBottom: 8 }}>Ya tienes cuenta?</p>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--hb-primary)', fontSize: 13, fontWeight: 500 }}>
            Inicia sesion aqui
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--hb-muted)', fontSize: 13 }}>
            <ArrowLeft size={15} /> Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}

function Field({ id, label, icon, children }) {
  return (
    <div className="hb-field">
      <label htmlFor={id}>{label}</label>
      <div style={{ position: 'relative' }}>
        {icon}
        {children}
      </div>
    </div>
  )
}

function moneyValue(value) {
  const cleaned = value.replace(/[^0-9.]/g, '')
  const parts = cleaned.split('.')
  return parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned
}

function passwordTooShort(password) {
  return password.length < 8
}

const iconStyle = {
  position: 'absolute',
  left: 12,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#9ca3af',
  pointerEvents: 'none',
}
