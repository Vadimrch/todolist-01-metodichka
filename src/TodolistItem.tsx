import {Button} from "./Button.tsx";

export type Props = {
    title: string
    tasks: Task[]
}
export type Task = {
    id: number
    title: string
    isDone: boolean
}

export const TodolistItem = ({title, tasks}: Props) => {
    // const {title, tasks}=props
    return (
        <div className="app">
            <div>
                <h3>{title}</h3>
                <div>
                    <input/>
                    <Button title={"+"}/>
                </div>
                {tasks.length === 0
                ? (<p>Тасок нет</p>)
                : (
                <ul>
                    {tasks.map(task => {
                        return (
                            <li>
                                <input type="checkbox" checked={task.isDone} />
                                <span>{task.title}</span>
                            </li>
                        )
                    })}
                </ul>
)}
                <div>
                    <Button title={"All"}/>
                    <Button title={"Active"}/>
                    <Button title={"Completed"}/>
                </div>
            </div>
        </div>
    )
}