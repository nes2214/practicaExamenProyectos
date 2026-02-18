CREATE DATABASE IF NOT EXISTS `examen_uf2` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish2_ci;
USE `examen_uf2`;


CREATE TABLE `animals` (
  `id` int(10) UNSIGNED NOT NULL,
  `especie` enum('au','mamífer','amfibi','rèptil','peix') NOT NULL,
  `nom_animal` varchar(100) NOT NULL,
  `sexe` enum('mascle','femella') NOT NULL,
  `any_naixement` year(4) NOT NULL,
  `pais` varchar(100) NOT NULL,
  `continent` enum('Europa','Àfrica','Àsia','Oceania','Amèrica') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish2_ci;



INSERT INTO `animals` (`id`, `especie`, `nom_animal`, `sexe`, `any_naixement`, `pais`, `continent`) VALUES
(1, 'mamífer', 'Lleó', 'mascle', '2019', 'Kenya', 'Àfrica'),
(2, 'mamífer', 'Elefant africà', 'femella', '2015', 'Tanzània', 'Àfrica'),
(3, 'rèptil', 'Iguana verda', 'femella', '2020', 'Mèxic', 'Amèrica'),
(4, 'peix', 'Salmó atlàntic', 'mascle', '2022', 'Noruega', 'Europa'),
(5, 'au', 'Àguila reial', 'femella', '2018', 'Espanya', 'Europa'),
(6, 'amfibi', 'Granota verda', 'mascle', '2021', 'França', 'Europa'),
(7, 'rèptil', 'Cocodril del Nil', 'mascle', '2016', 'Egipte', 'Àfrica'),
(8, 'mamífer', 'Cangur roig', 'femella', '2017', 'Austràlia', 'Oceania'),
(9, 'au', 'Kiwi', 'femella', '2020', 'Nova Zelanda', 'Oceania'),
(10, 'peix', 'Piraña roja', 'mascle', '2023', 'Brasil', 'Amèrica');


ALTER TABLE `animals`
  ADD PRIMARY KEY (`id`);





