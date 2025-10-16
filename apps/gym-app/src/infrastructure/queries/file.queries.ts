export const queriesFiles = {
	getFileById: `
        SELECT * FROM tbl_gm_clients_files
        WHERE client_file_id = $1
        ORDER BY name DESC
    `,
	getFilesByClientId: `
        SELECT * FROM tbl_gm_clients_files
        WHERE client_id = $1
        ORDER BY name DESC
    `,
	createClientFile: `
        INSERT INTO tbl_gm_clients_files (client_id, name, file_path, file_type)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `,
	deleteClientFile: `
        DELETE FROM tbl_gm_clients_files
        WHERE client_file_id = $1
    `,
}
