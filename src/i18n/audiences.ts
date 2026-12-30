import type { Locale } from './content';
import { localize } from './pages';

export const solutionLabel=(lang:Locale)=>localize(['Solutions','Soluções','Soluciones'],lang);

const audiences = [
  ['wallets', ['Wallets','Carteiras','Billeteras'],
    ['Add trading to your wallet','Integrar negociação à carteira','Integrar operaciones en la billetera']],
  ['fintechs', ['Fintechs and platforms','Fintechs e plataformas','Fintechs y plataformas'],
    ['Assess a payment route','Avaliar uma rota de pagamento','Evaluar una ruta de pago']],
  ['operators', ['Node operators','Operadores de nós','Operadores de nodos'],
    ['Run a local node','Operar um nó local','Operar un nodo local']],
  ['developers', ['Developers','Desenvolvedores','Desarrolladores'],
    ['Test the SDK','Testar o SDK','Probar el SDK']],
  ['agents', ['AI agents','Agentes de IA','Agentes de IA'],
    ['Query the protocol','Consultar o protocolo','Consultar el protocolo']],
  ['traders', ['Users and traders','Usuários e traders','Usuarios y traders'],
    ['Follow a P2P purchase','Acompanhar uma compra P2P','Seguir una compra P2P']]
] as const;

export type Audience = typeof audiences[number][0];
export const solutions = (lang:Locale) => audiences.map(([id,names,goals])=>({
  id, path:'solutions/'+id, name:localize(names,lang), goal:localize(goals,lang)
}));
