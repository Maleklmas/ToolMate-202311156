# SonarQube configuration (Set-up A)

Run SonarQube Community Build with `docker compose up -d`, then open http://localhost:9000. The project key is `toolmate`; new code is defined as **Previous version** using `sonar.projectVersion`.

Create a JavaScript profile named **ToolMate JS** from Sonar way and set: `javascript:S1541` complexity 10, `javascript:S138` maximum function length 60, and `javascript:S1067` maximum expression complexity 3. Deactivate `javascript:S1135` because TODO work is tracked as issues.

Create and assign **ToolMate Gate** for new code: reliability rating A, security rating A, security-hotspots reviewed 100%, maintainability rating A, coverage at least 80%, and duplicated lines at most 3%. CI waits for this gate and fails when it fails.
