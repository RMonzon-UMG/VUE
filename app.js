new Vue({
    el: '#app',
    data: {
        nombreUsuario: '',
        
        nuevaTarea: '',
        tareas: [],
        ultimaActualizacion: 'Nunca',
        contadorId: 1
    },
    
    // Propiedades computadas
    computed: {
        mensajeBienvenidaComputada() {
            if (!this.nombreUsuario.trim()) {
                return '¡Hola! Ingresa tu nombre para ver un mensaje personalizado.';
            }
            return `¡Bienvenido/a, ${this.nombreUsuario.trim()}! Este mensaje se actualiza con una propiedad computada.`;
        },
        
        totalTareas() {
            return this.tareas.length;
        },
        
        tareasCompletadas() {
            return this.tareas.filter(tarea => tarea.completada).length;
        },
        
        tareasPendientes() {
            return this.tareas.filter(tarea => !tarea.completada).length;
        },
        
        porcentajeCompletado() {
            if (this.totalTareas === 0) return 0;
            return Math.round((this.tareasCompletadas / this.totalTareas) * 100);
        }
    },
    
    // Watchers (observadores)
    watch: {
        tareas: {
            handler(nuevasTareas) {
                this.guardarEnLocalStorage();
                console.log('Watcher activado: Tareas guardadas en localStorage');
            },
            deep: true
        },
        
        nombreUsuario(nuevoNombre, nombreAnterior) {
            console.log(`Watcher: Nombre cambió de "${nombreAnterior}" a "${nuevoNombre}"`);
        }
    },
    
    methods: {
        // metodo para comparar con propiedad computada
        mensajeBienvenidaMetodo() {
            console.log('Método ejecutado - menos eficiente que propiedad computada');
            if (!this.nombreUsuario.trim()) {
                return '¡Hola! Ingresa tu nombre para ver un mensaje personalizado.';
            }
            return `¡Bienvenido/a, ${this.nombreUsuario.trim()}! Este mensaje se genera con un método.`;
        },
        
        // metodos para manejar las tareas
        agregarTarea() {
            const textoTarea = this.nuevaTarea.trim();
            if (textoTarea) {
                const nuevaTarea = {
                    id: this.contadorId++,
                    texto: textoTarea,
                    completada: false,
                    fechaCreacion: new Date().toLocaleString()
                };
                this.tareas.push(nuevaTarea);
                this.nuevaTarea = '';
                console.log('Nueva tarea agregada:', nuevaTarea);
            }
        },
        
        eliminarTarea(index) {
            const tareaEliminada = this.tareas[index];
            this.tareas.splice(index, 1);
            console.log('Tarea eliminada:', tareaEliminada);
        },
        
        marcarTodasCompletadas() {
            this.tareas.forEach(tarea => {
                tarea.completada = true;
            });
            console.log('Todas las tareas marcadas como completadas');
        },
        
        eliminarCompletadas() {
            const tareasEliminadas = this.tareas.filter(tarea => tarea.completada);
            this.tareas = this.tareas.filter(tarea => !tarea.completada);
            console.log('Tareas completadas eliminadas:', tareasEliminadas);
        },
        
        eliminarTodas() {
            if (confirm('¿Estás seguro de que quieres eliminar todas las tareas?')) {
                this.tareas = [];
                console.log('Todas las tareas eliminadas');
            }
        },
        
        // Método para guardar en localStorage
        guardarEnLocalStorage() {
            try {
                localStorage.setItem('vue-tareas', JSON.stringify(this.tareas));
                this.ultimaActualizacion = new Date().toLocaleString();
                console.log('Tareas guardadas en localStorage exitosamente');
            } catch (error) {
                console.error('Error al guardar en localStorage:', error);
            }
        },
        
        cargarDesdeLocalStorage() {
            try {
                const tareasGuardadas = localStorage.getItem('vue-tareas');
                if (tareasGuardadas) {
                    this.tareas = JSON.parse(tareasGuardadas);
                    if (this.tareas.length > 0) {
                        const maxId = Math.max(...this.tareas.map(tarea => tarea.id));
                        this.contadorId = maxId + 1;
                    }
                    console.log('Tareas cargadas desde localStorage:', this.tareas);
                }
            } catch (error) {
                console.error('Error al cargar desde localStorage:', error);
            }
        }
    },
    
    // Ciclo de vida: se ejecuta cuando la instancia Vue está lista
    mounted() {
        console.log('Aplicación Vue.js iniciada correctamente');
        
        // Cargar tareas guardadas al iniciar la aplicación
        this.cargarDesdeLocalStorage();
        
        // Mensaje de bienvenida en consola
        console.log('='.repeat(50));
        console.log('🎯 PROYECTO VUE.JS - PROPIEDADES COMPUTADAS Y WATCHERS');
        console.log('='.repeat(50));
        console.log('Semana 1: Ejercicio de nombre con propiedades computadas vs métodos');
        console.log('Semana 2: To-do list con watchers y localStorage');
        console.log('📚 Documentación seguida: https://es.vuejs.org/v2/guide/computed');
        console.log('='.repeat(50));
        
        this.$nextTick(() => {
            console.log('💡 Demostraciones:');
            console.log('- Las propiedades computadas se cachean y solo se recalculan cuando sus dependencias cambian');
            console.log('- Los watchers observan cambios y ejecutan código cuando algo cambia');
            console.log('- localStorage se actualiza automáticamente con watchers');
        });
    }
});