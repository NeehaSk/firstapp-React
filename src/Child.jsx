import './Child.css'
function Child(props){
    console.log(props)
    return(
        <div className='parent'>
            Gooooooood afterrrnooooon{props.name} {props.age}

        </div>
    )
}
export default Child