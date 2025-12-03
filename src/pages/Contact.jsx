import { useState } from 'react';


const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);


    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'El nombre es requerido';
        if (!form.email.trim()) newErrors.email = 'El email es requerido';
        else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email inválido';
        return newErrors;
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length === 0) {
            setSuccess(true);
            setErrors({});
            // Simular envío
            console.log('Enviado:', form);
            setForm({ name: '', email: '', message: '' });

            // Ocultar mensaje de éxito tras 3 segundos
            setTimeout(() => setSuccess(false), 3000);
        } else {
            setErrors(validationErrors);
            setSuccess(false);
        }
    };


    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <div className="card shadow border-0 p-4">
                        <h2 className="text-center mb-4">Contáctanos</h2>

                        {success && (
                            <div className="alert alert-success text-center animate__animated animate__fadeIn">
                                ¡Mensaje enviado con éxito! 🚀
                            </div>
                        )}


                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Nombre</label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="Tu nombre"
                                />
                                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                            </div>


                            <div className="mb-3">
                                <label className="form-label fw-bold">Email</label>
                                <input
                                    type="email"
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    placeholder="correo@ejemplo.com"
                                />
                                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                            </div>


                            <div className="mb-4">
                                <label className="form-label fw-bold">Mensaje</label>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    placeholder="¿En qué podemos ayudarte?"
                                ></textarea>
                            </div>


                            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Contact;
