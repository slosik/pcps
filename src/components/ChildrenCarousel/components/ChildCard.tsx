import { EntityCard, type Entity } from "../../EntityCard"

interface ChildCardProps {
  item: any // TODO: Add proper type
  expandedSections: {
    description: boolean
    financial: boolean
  }
  onToggleSection: (section: "description" | "financial") => void
}

export function ChildCard({ item, expandedSections, onToggleSection }: ChildCardProps) {
  // Mapping carousel data to Entity format
  const entity: Entity = {
    id: item.id,
    created_at: item.created_at,
    person_name: item.title,
    help_type: item.type,
    description: item.desc,
    money: item.money,
    current_money: item.current_money
  }

  return (
    <EntityCard
      entity={entity}
      entityType="dziecko"
      expandedSections={expandedSections}
      onToggleSection={onToggleSection}
    />
  )
}
