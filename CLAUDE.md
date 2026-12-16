# Instrucciones para Claude en este repositorio

Este repositorio es In Plain Sight, el proyecto de grado de Cristian Chaves y Jimmy Villarraga. Lo que haga uno lo debe conocer el otro: el estado compartido vive en este repositorio y en Jira (proyecto KAN, https://matein2425.atlassian.net).

## Al empezar
1. Lee docs/ESTADO.md y la última entrada de docs/BITACORA.md.
2. Revisa `git log` desde esa entrada y los PR abiertos.
3. Si tienes acceso a Jira, revisa las tareas en "En progreso" y "Pruebas".

## Al terminar
- Agrega una entrada a docs/BITACORA.md con fecha, autor, qué cambió, decisiones y pendientes.
- Reescribe docs/ESTADO.md si cambió el estado del proyecto.
- Toda decisión técnica nueva va en docs/decisiones/NNN-titulo.md.

## Reglas que no cambian
- Extensión para Google Chrome de escritorio, Manifest V3. Permisos: activeTab y scripting. El permiso offscreen solo entra si la decisión 001 lo exige.
- El análisis solo corre cuando el usuario lo pide.
- Todo local: sin servidores, sin servicios externos, sin modelos de aprendizaje automático entrenados. Ni la URL ni la captura salen del equipo.
- Nunca se leen ni se guardan los valores escritos en formularios.
- Los clones solo existen en el servidor local (HTTPS con mkcert, dominios .test). Nunca se publican ni llevan datos reales.
- Los umbrales se fijan con el conjunto de calibración y se congelan, con su versión, antes de la prueba final.

## Convenciones
Ramas, commits y PR llevan la clave de Jira (KAN-n). Ver docs/CONVENCIONES.md. Nada entra a main sin la revisión del otro integrante.

## Estilo
Español. Textos académicos en tercera persona. Sin guiones largos en la prosa. No inventes cifras ni fuentes.
