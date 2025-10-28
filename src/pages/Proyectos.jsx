import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Download, Trash2, Calendar, DollarSign } from 'lucide-react';
import { AnimatedCard, GradientText, Button } from '../components/ui';
import { useAuthStore } from '../store/authStore';

// Datos de ejemplo
const MOCK_PROYECTOS = [
  {
    id: 1,
    nombre: 'Inversión Roma Norte',
    zona: 'Roma Norte',
    monto: 2000000,
    roi: 18,
    fecha: '2025-01-15',
    archivo: 'plano-roma.pdf',
  },
  {
    id: 2,
    nombre: 'Desarrollo Condesa',
    zona: 'Condesa',
    monto: 3500000,
    roi: 16,
    fecha: '2025-02-20',
    archivo: 'proyecto-condesa.pdf',
  },
];

export const Proyectos = () => {
  const { user } = useAuthStore();
  const [proyectos, setProyectos] = useState(MOCK_PROYECTOS);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    // Simular upload
    setTimeout(() => {
      const newProyecto = {
        id: proyectos.length + 1,
        nombre: file.name.replace(/\.[^/.]+$/, ''),
        zona: 'CDMX',
        monto: 0,
        roi: 0,
        fecha: new Date().toISOString().split('T')[0],
        archivo: file.name,
      };

      setProyectos([...proyectos, newProyecto]);
      setUploading(false);
    }, 1500);
  };

  const handleDelete = (id) => {
    setProyectos(proyectos.filter(p => p.id !== id));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Inicia sesión para ver tus proyectos
          </h2>
          <p className="text-text-muted">
            Necesitas estar autenticado para acceder a esta sección
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-background-card border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              <GradientText>Mis Proyectos</GradientText>
            </h1>
            <p className="text-text-muted">
              Gestiona tus simulaciones y documentos guardados
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Section */}
        <AnimatedCard delay={0.1} className="p-6 mb-8">
          <h3 className="text-white font-semibold mb-4">Subir Nuevo Documento</h3>
          <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 hover:border-primary/50 transition-colors">
            <div className="text-center">
              <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
              <h4 className="text-white font-semibold mb-2">
                Arrastra archivos aquí o haz clic para seleccionar
              </h4>
              <p className="text-text-muted text-sm mb-4">
                PDF, PNG, JPG hasta 10MB
              </p>
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                accept=".pdf,.png,.jpg,.jpeg"
              />
              <label htmlFor="file-upload">
                <Button variant="primary" className="cursor-pointer" disabled={uploading}>
                  {uploading ? 'Subiendo...' : 'Seleccionar Archivo'}
                </Button>
              </label>
            </div>
          </div>
        </AnimatedCard>

        {/* Projects List */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-xl mb-4">
            Proyectos Guardados ({proyectos.length})
          </h3>

          {proyectos.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-muted">No tienes proyectos guardados aún</p>
            </div>
          ) : (
            proyectos.map((proyecto, index) => (
              <AnimatedCard key={proyecto.id} delay={0.1 * index} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg mb-1">
                        {proyecto.nombre}
                      </h4>
                      <p className="text-text-muted text-sm mb-3">{proyecto.archivo}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-text-muted" />
                          <span className="text-text-muted text-sm">
                            {new Date(proyecto.fecha).toLocaleDateString('es-MX')}
                          </span>
                        </div>

                        {proyecto.monto > 0 && (
                          <>
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-text-muted" />
                              <span className="text-text-muted text-sm">
                                ${proyecto.monto.toLocaleString()} MXN
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-text-muted text-sm">ROI:</span>
                              <span className="text-primary font-semibold text-sm">
                                {proyecto.roi}%
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 ml-4">
                    <button
                      className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                      title="Descargar"
                    >
                      <Download className="w-5 h-5 text-text-muted hover:text-white" />
                    </button>
                    <button
                      onClick={() => handleDelete(proyecto.id)}
                      className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="w-5 h-5 text-text-muted hover:text-red-500" />
                    </button>
                  </div>
                </div>
              </AnimatedCard>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
