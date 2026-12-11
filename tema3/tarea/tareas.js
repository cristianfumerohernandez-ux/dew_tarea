const API_URL = "http://localhost:8000/"

const ulTaskList = document.getElementById("tasks-list")
const formCreateTasks = document.getElementById("form-create-task")
const inputTitulo = document.getElementById("title")
const selectPriority = document.getElementById("priority")
const ckbStartNode = document.getElementById("start-node")
const selectProject = document.getElementById("project")
let PROJECTS;

async function getTasks() {
    const url = API_URL + "tasks";
    try {
        const res = await fetch(url)
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`404: No se encuentra el recurso task`);
            }
            if (res.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperad: ${res.status}`)

        }
        return await res.json()


    } catch (error) {
        console.error("Fallo al obtener las tareas:", error.message);
        return {
            name: "Error al cargar las tareas: " + error.message
        }
    }
}

async function getProjects() {
    const url = API_URL + "projects";
    try {
        const res = await fetch(url)
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`404: No se encuentra el recurso project`);
            }
            if (res.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperad: ${res.status}`)

        }
        return await res.json()


    } catch (error) {
        console.error("Fallo al obtener los proyectos:", error.message);
        return {
            name: "Error al cargar los proyectos: " + error.message
        }
    }
}

async function createTask(task) {
    const url = API_URL + "tasks";
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json", // Avisa al servidor de que el body es JSON
            "Accept": "application/json",       // Pide que la respuesta vuelva en JSON
        },
        body: JSON.stringify(task)
    }
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            throw new Error(`Error HTTP ${res.status}: ${res.statusText}`);
        }
        const newTask = await res.json()
        return newTask

    } catch (error) {
        console.error("Fallo al crear tarea:", error.message);
        return {
            name: "Error al cargar la tarea: " + error.message
        }
    }
}


async function createExampleTask() {
    const exampleTask = {
        "title": "Mi tarea desde el cliente",
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": "medium",
        "estimated_hours": 8,
        "project_id": 1,
        "is_start_node": false,
        "is_end_node": false,
        "depends_on": [
            1,
            2
        ],
        "assignees": [
            "ana.dev",
            "carlos.sec"
        ]
    };
    const serverTask = await createTask(exampleTask)
    console.log(serverTask);
    showAllTasks()
}
function showTasks(tasks) {
    tasks.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t.title
        li.classList.add(t.priority)
        li.dataset.id = t.id
        const btnEliminar = document.createElement("button")
        btnEliminar.textContent = "X Eliminar X"
        btnEliminar.classList.add('btnDelete')
        li.appendChild(btnEliminar)
        ulTaskList.append(li);
    });
}

async function showAllTasks() {
    ulTaskList.textContent = "Cargando..."
    const tasks = await getTasks();
    ulTaskList.textContent = ""
    showTasks(tasks)
}

formCreateTasks.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newTask = {
        "title": inputTitulo.value,
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": selectPriority.value,
        "estimated_hours": 8,
        "project_id": selectProject.value,
        "is_start_node": ckbStartNode.checked,
        "is_end_node": false,
        "depends_on": [],
        "assignees": []
    }
    const serverTask = await createTask(newTask)
    console.log(serverTask);
    showAllTasks()
})
async function getAllProjects() {
    PROJECTS = await getProjects()
    PROJECTS.forEach(p => {
        const option = document.createElement('option')
        option.textContent = p.name + ": " + p.name;
        option.value = p.id
        selectProject.append(option)
    })
}

async function deleteTask(id) {
    const url = API_URL + "tasks/" + id;
    const options = {
        method: "DELETE",
    }
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            throw new Error(`Error HTTP ${res.status}: ${res.statusText}`);
        }
        
        return true

    } catch (error) {
        console.error("Fallo al borrar tarea:", error.message);
        return {
            name: "Error al borrar la tarea: " + error.message
        }
    }
}

ulTaskList.addEventListener('click', async(e) => {
    const element = e.target
    if (element.classList.contains('btnDelete')) {
        const id = element.parentElement.dataset.id
        console.log("borrando...", id)
        try{
            await deleteTask(id)
            console.log('borrado');
            element.parentElement.remove()
        }catch (error){
            console.error("Fallo al borrar tarea:", error.message);
        }
    }
})

getAllProjects()

showAllTasks()