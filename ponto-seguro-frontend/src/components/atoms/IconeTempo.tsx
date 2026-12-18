import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Moon, Snowflake, Sun } from 'lucide-react';

export function IconeTempo({ codigo, dia = true, tamanho = 24 }: { codigo: number; dia?: boolean; tamanho?: number }) {
  const props = { size: tamanho, 'aria-hidden': true } as const;
  if (codigo === 0 || codigo === 1) return dia ? <Sun {...props} /> : <Moon {...props} />;
  if (codigo === 2) return <CloudSun {...props} />;
  if (codigo === 3) return <Cloud {...props} />;
  if (codigo === 45 || codigo === 48) return <CloudFog {...props} />;
  if (codigo >= 51 && codigo <= 57) return <CloudDrizzle {...props} />;
  if ((codigo >= 61 && codigo <= 67) || (codigo >= 80 && codigo <= 82)) return <CloudRain {...props} />;
  if ((codigo >= 71 && codigo <= 77) || codigo === 85 || codigo === 86) return <Snowflake {...props} />;
  if (codigo >= 95) return <CloudLightning {...props} />;
  return <Cloud {...props} />;
}
