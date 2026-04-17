export default function StockBadge({ 
  status, 
  quantity, 
  compact = false 
}: { 
  status: string; 
  quantity?: number; 
  compact?: boolean 
}) {
  const normalizedStatus = status.toLowerCase()
  
  let bgColor = 'bg-muted/20'
  let textColor = 'text-muted'
  let label = status || 'Unknown'
  
  if (normalizedStatus.includes('in stock') || normalizedStatus === 'in_stock') {
    bgColor = 'bg-success/20'
    textColor = 'text-success'
    label = quantity && quantity > 0 ? `In Stock (${quantity})` : 'In Stock'
  } else if (normalizedStatus.includes('low')) {
    bgColor = 'bg-warning/20'
    textColor = 'text-warning'
    label = quantity ? `Low Stock (${quantity})` : 'Low Stock'
  } else if (normalizedStatus.includes('out')) {
    bgColor = 'bg-danger/20'
    textColor = 'text-danger'
    label = 'Out of Stock'
  } else if (normalizedStatus.includes('pre')) {
    bgColor = 'bg-accent/20'
    textColor = 'text-accent'
    label = 'Pre-Order'
  }

  if (!status) return null

  return (
    <span className={`inline-flex items-center gap-1 ${bgColor} ${textColor} ${compact ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'} rounded-full font-medium`}>
      <span className={`w-2 h-2 rounded-full ${textColor.replace('text-', 'bg-')}`} />
      {label}
    </span>
  )
}