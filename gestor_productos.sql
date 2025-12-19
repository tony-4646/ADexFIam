-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 19-12-2025 a las 18:12:32
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gestor_productos`
--

DELIMITER $$
--
-- Procedimientos
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `pretiroproducto` (IN `p_id` INT, IN `p_cantidad_retirar` INT)   BEGIN
    DECLARE v_stock_actual INT;
    DECLARE v_estado_producto ENUM('1', '2');

    SELECT p2stock, p2estado INTO v_stock_actual, v_estado_producto
    FROM productos 
    WHERE p2id = p_id;

    IF v_estado_producto IS NULL THEN
        SELECT CONCAT('Error: El producto con ID ', p_id, ' no existe.') AS Mensaje;
    
    ELSEIF v_estado_producto = '1' THEN
        SELECT 'Error: El producto está desactivado. No se pueden realizar retiros.' AS Mensaje;

    ELSEIF v_stock_actual >= p_cantidad_retirar THEN
        UPDATE productos 
        SET p2stock = p2stock - p_cantidad_retirar 
        WHERE p2id = p_id;
        
        SELECT CONCAT('Éxito, nuevo stock: ', v_stock_actual - p_cantidad_retirar) AS Mensaje;
    
    ELSE
        SELECT CONCAT('Error, stock insuficiente. Stock actual: ', v_stock_actual) AS Mensaje;
    END IF;
END$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `entradas`
--

CREATE TABLE `entradas` (
  `eid` int(11) NOT NULL,
  `p2id` int(11) DEFAULT NULL,
  `ecantidad` int(11) NOT NULL,
  `efechaentrada` datetime DEFAULT current_timestamp(),
  `eobservaciones` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `entradas`
--

INSERT INTO `entradas` (`eid`, `p2id`, `ecantidad`, `efechaentrada`, `eobservaciones`) VALUES
(1, 1, 50, '2025-12-18 19:12:18', 'Llegada de contenedor A1'),
(2, 3, 4, '2025-12-19 11:51:41', 'Ingreso de un lote de smartphones');

--
-- Disparadores `entradas`
--
DELIMITER $$
CREATE TRIGGER `actualizarstock` AFTER INSERT ON `entradas` FOR EACH ROW BEGIN
    UPDATE productos
    SET p2stock = p2stock + NEW.ecantidad
    WHERE p2id = NEW.p2id;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `validadorproductos` BEFORE INSERT ON `entradas` FOR EACH ROW BEGIN
    DECLARE v_estado_proveedor ENUM('1', '2');
    DECLARE v_estado_producto ENUM('1', '2');

    SELECT pr.p2estado, pv.p1estado INTO v_estado_producto, v_estado_proveedor
    FROM productos pr
    JOIN proveedores pv ON pr.p1id = pv.p1id
    WHERE pr.p2id = NEW.p2id;

    IF v_estado_producto = '1' THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Error: Producto inactivo';
    END IF;

    IF v_estado_proveedor = '1' THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Error: Proveedor inactivo';
    END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `p2id` int(11) NOT NULL,
  `p2nombreproducto` varchar(100) NOT NULL,
  `p2descripcion` text DEFAULT NULL,
  `p2preciounitario` decimal(10,2) DEFAULT 0.00,
  `p2stock` int(11) DEFAULT 0,
  `p1id` int(11) DEFAULT NULL,
  `p2estado` enum('1','2') NOT NULL DEFAULT '2' COMMENT '1 = Inactivo / 2 = Activo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`p2id`, `p2nombreproducto`, `p2descripcion`, `p2preciounitario`, `p2stock`, `p1id`, `p2estado`) VALUES
(1, 'Monitor Gamer', NULL, 250.00, 1, 1, '1'),
(2, 'Televisión gama alta', 'Pantalla OLED', 500.00, 0, 2, '1'),
(3, 'Smartphone', 'celular', 200.00, 4, 1, '2');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedores`
--

CREATE TABLE `proveedores` (
  `p1id` int(11) NOT NULL,
  `p1empresa` varchar(100) NOT NULL,
  `p1nombrecontacto` varchar(100) NOT NULL,
  `p1telefono` varchar(10) NOT NULL,
  `p1email` varchar(100) NOT NULL,
  `p1estado` enum('1','2') NOT NULL DEFAULT '2' COMMENT '1 = Inactivo / 2 = Activo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `proveedores`
--

INSERT INTO `proveedores` (`p1id`, `p1empresa`, `p1nombrecontacto`, `p1telefono`, `p1email`, `p1estado`) VALUES
(1, 'Distribuidora Global', 'Ana López', '0999981221', 'ana@gmail.com', '2'),
(2, 'Ecommerce', 'Juan Marino', '9999812121', 'juan@gmail.com', '2');

-- --------------------------------------------------------

--
-- Estructura Stand-in para la vista `vstockbajo`
-- (Véase abajo para la vista actual)
--
CREATE TABLE `vstockbajo` (
`vidproducto` int(11)
,`vproducto` varchar(100)
,`vstock` int(11)
,`vidproveedor` int(11)
,`vtelefono` varchar(10)
,`vempresa` varchar(100)
);

-- --------------------------------------------------------

--
-- Estructura para la vista `vstockbajo`
--
DROP TABLE IF EXISTS `vstockbajo`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vstockbajo`  AS SELECT `pr`.`p2id` AS `vidproducto`, `pr`.`p2nombreproducto` AS `vproducto`, `pr`.`p2stock` AS `vstock`, `pv`.`p1id` AS `vidproveedor`, `pv`.`p1telefono` AS `vtelefono`, `pv`.`p1empresa` AS `vempresa` FROM (`productos` `pr` join `proveedores` `pv` on(`pr`.`p1id` = `pv`.`p1id`)) WHERE `pr`.`p2stock` < 5 AND `pr`.`p2estado` = '2' AND `pv`.`p1estado` = '2' ;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `entradas`
--
ALTER TABLE `entradas`
  ADD PRIMARY KEY (`eid`),
  ADD KEY `p2id` (`p2id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`p2id`),
  ADD KEY `p1id` (`p1id`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`p1id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `entradas`
--
ALTER TABLE `entradas`
  MODIFY `eid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `p2id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  MODIFY `p1id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `entradas`
--
ALTER TABLE `entradas`
  ADD CONSTRAINT `entradas_ibfk_1` FOREIGN KEY (`p2id`) REFERENCES `productos` (`p2id`);

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`p1id`) REFERENCES `proveedores` (`p1id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
