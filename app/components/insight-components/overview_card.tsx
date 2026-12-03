type OverviewCardProps = {
    title:string,
    value:number
}
export default function OverviewCard(props:OverviewCardProps){
    return (
        <div className="p-2 m-1 border border-gray-300 rounded-md">
            <div className="text-center font-bold">{props.title}</div>
            <div className="text-center text-2xl">{props.value.toLocaleString('en-US')}</div>
        </div>
    )
}