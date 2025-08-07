use wasm_bindgen::prelude::*;
use argon2::{
    password_hash::{PasswordHash, PasswordHasher, PasswordVerifier, SaltString},
    Argon2,
};
use rand::Rng;



#[wasm_bindgen]
pub fn hash_argon2(password: String) -> Result<String, String>{
    let raw_salt: [u8; 16] = rand::thread_rng().r#gen();
    let salt = SaltString::b64_encode(&raw_salt)
        .map_err(|e| format!("Error creando salt: {}", e))?;

    let argon2 = Argon2::default();
    let password_hash = argon2
        .hash_password(password.as_bytes(), &salt)
        .map_err(|e| format!("Error generando hash: {}", e))?;

    Ok(password_hash.to_string())
    
}

#[wasm_bindgen]
pub fn verificar_argon2(password: &str, hash: &str) -> bool {
    match PasswordHash::new(hash) {
        Ok(parsed) => Argon2::default()
            .verify_password(password.as_bytes(), &parsed)
            .is_ok(),
        Err(_) => false,
    }
}