import type { Skill, SkillCategory } from '../types';
import { SkillIcon } from './Icons';

interface SkillsProps {
  skills: Skill[];
}

const GROUPS: { key: SkillCategory; label: string }[] = [
  { key: 'USING_NOW', label: 'USING NOW:' },
  { key: 'LEARNING', label: 'LEARNING:' },
  { key: 'OTHER_SKILLS', label: 'OTHER SKILLS:' },
];

export function Skills({ skills }: SkillsProps) {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-heading">
      <div className="skills__header">
        <h2 id="skills-heading" className="boxed-title">
          SKILLS
        </h2>
      </div>

      <div className="skills__groups">
        {GROUPS.map((group) => {
          const items = skills
            .filter((skill) => skill.category === group.key)
            .sort((a, b) => a.order - b.order);

          if (items.length === 0) return null;

          return (
            <div key={group.key}>
              <h3 className="skills__group-title">{group.label}</h3>
              <div className="skills__grid">
                {items.map((skill) => (
                  <div key={skill._id ?? `${group.key}-${skill.name}`} className="skill-item">
                    <SkillIcon iconKey={skill.iconKey} />
                    <span className="skill-item__name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
