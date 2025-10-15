export const queriesFiles = {
	createClientFile: `
        INSERT INTO tbl_gm_clients_files (client_id, name, file_path, file_type)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `,
}
