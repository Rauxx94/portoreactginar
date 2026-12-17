export function Orbit({ label, center, pauseOnHover = true, children }) {
  return (
    <div
      className={`orbit-root ${pauseOnHover ? 'orbit-pause-hover' : ''}`}
      role="region"
      aria-label={label}
    >
      <div className="orbit-center">{center}</div>
      {children}
    </div>
  )
}

export function OrbitRing({
  items,
  radius = 120,
  duration = 24,
  reverse = false,
  track = 'solid',
  nodeSize = 'md',
}) {
  const diameter = radius * 2
  const count = items.length || 1

  return (
    <div
      className={`orbit-ring ${track === 'dashed' ? 'orbit-ring-dashed' : ''}`}
      style={{
        width: `${diameter}px`,
        height: `${diameter}px`,
        animationDuration: `${duration}s`,
        animationDirection: reverse ? 'reverse' : 'normal',
      }}
    >
      {items.map((item, idx) => {
        const angle = (idx / count) * 2 * Math.PI
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius

        return (
          <div
            key={`${item.name}-${idx}`}
            className={`orbit-node orbit-node-${nodeSize}`}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
          >
            <div
              className="orbit-node-inner"
              style={{
                animationDuration: `${duration}s`,
                animationDirection: reverse ? 'normal' : 'reverse',
              }}
              title={item.name}
            >
              <img src={item.icon} alt={item.name} draggable={false} />
              <span className="orbit-tooltip font-mono">{item.name}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function TechOrbits({ techStack }) {
  const splitIndex = Math.min(5, Math.ceil(techStack.length / 3))
  const innerItems = techStack.slice(0, splitIndex)
  const outerItems = techStack.slice(splitIndex)

  return (
    <div className="orbit-stage">
      <Orbit
        label="Frameworks and tools orbiting Ginar"
        pauseOnHover
        center={
          <div className="orbit-center-badge">
            <span className="font-sans" style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Ginar.
            </span>
            <span className="font-mono" style={{ fontSize: '9px', color: 'var(--ink-muted)' }}>
              STACK
            </span>
          </div>
        }
      >
        <OrbitRing items={innerItems} radius={112} duration={22} nodeSize="sm" />
        {outerItems.length > 0 && (
          <OrbitRing items={outerItems} radius={196} duration={36} reverse track="dashed" nodeSize="md" />
        )}
      </Orbit>
    </div>
  )
}
