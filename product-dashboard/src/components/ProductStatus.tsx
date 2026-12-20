export default function ProductStatus({isActive,}:{isActive:boolean})
{
    return <span>{isActive ? 'Active' : 'Inactive'}</span>
}
