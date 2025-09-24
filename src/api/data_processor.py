"""
Data Processor API - Comprehensive data processing utilities
@fileoverview A Python module for data processing operations with type hints and comprehensive documentation
"""

from typing import List, Dict, Any, Optional, Union, Tuple, Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
import json
import csv
import logging
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@dataclass
class ProcessingResult:
    """
    Result of a data processing operation
    
    Attributes:
        success (bool): Whether the operation was successful
        data (Any): The processed data
        errors (List[str]): List of error messages
        metadata (Dict[str, Any]): Additional metadata about the operation
        processing_time (float): Time taken to process in seconds
    """
    success: bool
    data: Any
    errors: List[str]
    metadata: Dict[str, Any]
    processing_time: float

class DataProcessor:
    """
    A comprehensive data processor for various data operations
    
    This class provides methods for processing, transforming, and analyzing data
    from various sources including JSON, CSV, and custom data structures.
    
    Attributes:
        config (Dict[str, Any]): Configuration settings for the processor
        cache (Dict[str, Any]): Cache for storing processed data
    """
    
    def __init__(self, config: Optional[Dict[str, Any]] = None):
        """
        Initialize the DataProcessor
        
        Args:
            config (Optional[Dict[str, Any]]): Configuration dictionary.
                Supported keys:
                - 'cache_size': Maximum cache size (default: 100)
                - 'timeout': Processing timeout in seconds (default: 30)
                - 'parallel_workers': Number of parallel workers (default: 4)
        
        Example:
            >>> processor = DataProcessor({
            ...     'cache_size': 200,
            ...     'timeout': 60,
            ...     'parallel_workers': 8
            ... })
        """
        self.config = config or {}
        self.cache = {}
        self.cache_size = self.config.get('cache_size', 100)
        self.timeout = self.config.get('timeout', 30)
        self.parallel_workers = self.config.get('parallel_workers', 4)
        
        logger.info(f"DataProcessor initialized with config: {self.config}")
    
    def process_json_data(self, 
                         data: Union[str, Dict, List], 
                         transformations: Optional[List[Callable]] = None,
                         validate: bool = True) -> ProcessingResult:
        """
        Process JSON data with optional transformations
        
        Args:
            data (Union[str, Dict, List]): JSON data as string, dict, or list
            transformations (Optional[List[Callable]]): List of transformation functions
            validate (bool): Whether to validate the JSON structure
        
        Returns:
            ProcessingResult: Result object containing processed data and metadata
        
        Raises:
            ValueError: If JSON data is invalid
            TypeError: If transformations are not callable
        
        Example:
            >>> processor = DataProcessor()
            >>> data = '{"users": [{"name": "John", "age": 30}]}'
            >>> result = processor.process_json_data(data)
            >>> print(result.success)  # True
            >>> print(result.data)  # {'users': [{'name': 'John', 'age': 30}]}
            
            # With transformations
            >>> def add_id(record):
            ...     record['id'] = hash(record['name'])
            ...     return record
            >>> result = processor.process_json_data(
            ...     data, 
            ...     transformations=[add_id]
            ... )
        """
        start_time = datetime.now()
        errors = []
        
        try:
            # Parse JSON if string
            if isinstance(data, str):
                try:
                    parsed_data = json.loads(data)
                except json.JSONDecodeError as e:
                    raise ValueError(f"Invalid JSON format: {e}")
            else:
                parsed_data = data
            
            # Apply transformations
            if transformations:
                for i, transform in enumerate(transformations):
                    if not callable(transform):
                        raise TypeError(f"Transformation {i} is not callable")
                    
                    if isinstance(parsed_data, list):
                        parsed_data = [transform(item) for item in parsed_data]
                    else:
                        parsed_data = transform(parsed_data)
            
            # Validate if requested
            if validate:
                self._validate_json_structure(parsed_data)
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=True,
                data=parsed_data,
                errors=errors,
                metadata={
                    'original_type': type(data).__name__,
                    'transformation_count': len(transformations) if transformations else 0,
                    'validation_performed': validate
                },
                processing_time=processing_time
            )
            
        except Exception as e:
            errors.append(str(e))
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=False,
                data=None,
                errors=errors,
                metadata={'error_type': type(e).__name__},
                processing_time=processing_time
            )
    
    def process_csv_data(self, 
                        file_path: Union[str, Path], 
                        delimiter: str = ',',
                        encoding: str = 'utf-8',
                        skip_header: bool = False,
                        column_mapping: Optional[Dict[str, str]] = None) -> ProcessingResult:
        """
        Process CSV data from file
        
        Args:
            file_path (Union[str, Path]): Path to CSV file
            delimiter (str): CSV delimiter character (default: ',')
            encoding (str): File encoding (default: 'utf-8')
            skip_header (bool): Whether to skip the first row (default: False)
            column_mapping (Optional[Dict[str, str]]): Mapping of old column names to new ones
        
        Returns:
            ProcessingResult: Result object containing processed data and metadata
        
        Raises:
            FileNotFoundError: If CSV file doesn't exist
            UnicodeDecodeError: If file encoding is incorrect
        
        Example:
            >>> processor = DataProcessor()
            >>> result = processor.process_csv_data('data.csv')
            >>> if result.success:
            ...     print(f"Processed {len(result.data)} rows")
            
            # With column mapping
            >>> mapping = {'old_name': 'new_name', 'old_age': 'new_age'}
            >>> result = processor.process_csv_data(
            ...     'data.csv', 
            ...     column_mapping=mapping
            ... )
        """
        start_time = datetime.now()
        errors = []
        
        try:
            file_path = Path(file_path)
            if not file_path.exists():
                raise FileNotFoundError(f"CSV file not found: {file_path}")
            
            data = []
            with open(file_path, 'r', encoding=encoding, newline='') as file:
                reader = csv.DictReader(file, delimiter=delimiter)
                
                if skip_header:
                    next(reader, None)
                
                for row_num, row in enumerate(reader, start=1):
                    try:
                        # Apply column mapping if provided
                        if column_mapping:
                            row = {column_mapping.get(k, k): v for k, v in row.items()}
                        
                        data.append(row)
                    except Exception as e:
                        errors.append(f"Error processing row {row_num}: {e}")
                        continue
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=True,
                data=data,
                errors=errors,
                metadata={
                    'file_path': str(file_path),
                    'delimiter': delimiter,
                    'encoding': encoding,
                    'rows_processed': len(data),
                    'column_mapping_applied': column_mapping is not None
                },
                processing_time=processing_time
            )
            
        except Exception as e:
            errors.append(str(e))
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=False,
                data=None,
                errors=errors,
                metadata={'file_path': str(file_path)},
                processing_time=processing_time
            )
    
    def aggregate_data(self, 
                      data: List[Dict[str, Any]], 
                      group_by: str,
                      aggregations: Dict[str, str]) -> ProcessingResult:
        """
        Aggregate data by grouping and applying aggregation functions
        
        Args:
            data (List[Dict[str, Any]]): List of dictionaries to aggregate
            group_by (str): Column name to group by
            aggregations (Dict[str, str]): Dictionary mapping column names to aggregation functions
                Supported functions: 'sum', 'count', 'mean', 'min', 'max', 'first', 'last'
        
        Returns:
            ProcessingResult: Result object containing aggregated data and metadata
        
        Raises:
            ValueError: If group_by column doesn't exist
            KeyError: If aggregation column doesn't exist
        
        Example:
            >>> data = [
            ...     {'category': 'A', 'value': 10, 'count': 1},
            ...     {'category': 'A', 'value': 20, 'count': 2},
            ...     {'category': 'B', 'value': 30, 'count': 1}
            ... ]
            >>> result = processor.aggregate_data(
            ...     data, 
            ...     group_by='category',
            ...     aggregations={'value': 'sum', 'count': 'sum'}
            ... )
            >>> print(result.data)  # [{'category': 'A', 'value': 30, 'count': 3}, ...]
        """
        start_time = datetime.now()
        errors = []
        
        try:
            if not data:
                return ProcessingResult(
                    success=True,
                    data=[],
                    errors=errors,
                    metadata={'message': 'No data to aggregate'},
                    processing_time=0.0
                )
            
            # Check if group_by column exists
            if group_by not in data[0]:
                raise ValueError(f"Group by column '{group_by}' not found in data")
            
            # Group data
            groups = {}
            for item in data:
                key = item[group_by]
                if key not in groups:
                    groups[key] = []
                groups[key].append(item)
            
            # Apply aggregations
            aggregated_data = []
            for group_key, group_items in groups.items():
                result_item = {group_by: group_key}
                
                for column, agg_func in aggregations.items():
                    if column not in group_items[0]:
                        raise KeyError(f"Aggregation column '{column}' not found in data")
                    
                    values = [item[column] for item in group_items if item[column] is not None]
                    
                    if not values:
                        result_item[column] = None
                        continue
                    
                    if agg_func == 'sum':
                        result_item[column] = sum(values)
                    elif agg_func == 'count':
                        result_item[column] = len(values)
                    elif agg_func == 'mean':
                        result_item[column] = sum(values) / len(values)
                    elif agg_func == 'min':
                        result_item[column] = min(values)
                    elif agg_func == 'max':
                        result_item[column] = max(values)
                    elif agg_func == 'first':
                        result_item[column] = values[0]
                    elif agg_func == 'last':
                        result_item[column] = values[-1]
                    else:
                        raise ValueError(f"Unsupported aggregation function: {agg_func}")
                
                aggregated_data.append(result_item)
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=True,
                data=aggregated_data,
                errors=errors,
                metadata={
                    'group_by': group_by,
                    'aggregations': aggregations,
                    'groups_created': len(groups),
                    'total_items': len(data)
                },
                processing_time=processing_time
            )
            
        except Exception as e:
            errors.append(str(e))
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return ProcessingResult(
                success=False,
                data=None,
                errors=errors,
                metadata={'group_by': group_by, 'aggregations': aggregations},
                processing_time=processing_time
            )
    
    def _validate_json_structure(self, data: Any) -> None:
        """
        Validate JSON data structure
        
        Args:
            data (Any): Data to validate
        
        Raises:
            ValueError: If data structure is invalid
        """
        if data is None:
            raise ValueError("Data cannot be None")
        
        if isinstance(data, dict):
            for key, value in data.items():
                if not isinstance(key, str):
                    raise ValueError(f"Dictionary keys must be strings, got {type(key)}")
                self._validate_json_structure(value)
        elif isinstance(data, list):
            for item in data:
                self._validate_json_structure(item)
        elif not isinstance(data, (str, int, float, bool)):
            raise ValueError(f"Unsupported data type: {type(data)}")

# Example usage and testing
if __name__ == "__main__":
    # Example usage
    processor = DataProcessor({'cache_size': 50, 'timeout': 60})
    
    # Process JSON data
    json_data = '{"users": [{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]}'
    result = processor.process_json_data(json_data)
    print(f"JSON processing result: {result.success}")
    
    # Process CSV data (example)
    # result = processor.process_csv_data('example.csv')
    # print(f"CSV processing result: {result.success}")
    
    # Aggregate data
    sample_data = [
        {'category': 'A', 'value': 10, 'count': 1},
        {'category': 'A', 'value': 20, 'count': 2},
        {'category': 'B', 'value': 30, 'count': 1}
    ]
    agg_result = processor.aggregate_data(
        sample_data, 
        group_by='category',
        aggregations={'value': 'sum', 'count': 'sum'}
    )
    print(f"Aggregation result: {agg_result.success}")
    print(f"Aggregated data: {agg_result.data}")